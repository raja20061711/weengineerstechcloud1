import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Invoice } from '../models/Invoice.js';
import { Quotation } from '../models/Quotation.js';
import { Client } from '../models/Client.js';
import { Project } from '../models/Project.js';
import { generateInvoicePDF } from '../utils/pdfGenerator.js';
import { logAudit } from '../utils/audit.js';

export const generateNextInvoiceNumber = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await Invoice.countDocuments();
  return `WTE-INV-${year}-${String(count + 1).padStart(4, '0')}`;
};

export const generateNextQuotationNumber = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await Quotation.countDocuments();
  return `WTE-QUO-${year}-${String(count + 1).padStart(4, '0')}`;
};

export const getInvoicesAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, clientId, search } = req.query;
    const filter: any = {};
    if (status && status !== 'all') filter.status = status;
    if (clientId && clientId !== 'all') filter.clientId = clientId;
    if (search) {
      filter.$or = [
        { invoiceNumber: { $regex: String(search), $options: 'i' } },
        { clientName: { $regex: String(search), $options: 'i' } },
        { clientEmail: { $regex: String(search), $options: 'i' } },
      ];
    }

    const invoices = await Invoice.find(filter).sort({ issueDate: -1 });

    const totalBilled = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
    const totalPaid = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
    const totalOutstanding = invoices.reduce((sum, inv) => sum + inv.balanceAmount, 0);

    res.json({
      success: true,
      invoices,
      metrics: {
        totalBilled,
        totalPaid,
        totalOutstanding,
        count: invoices.length,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching invoices' });
  }
};

export const createInvoiceAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { clientId, projectId, items, taxPercent = 18, discountAmount = 0, dueDate, notes } = req.body;

    if (!clientId || !items || !items.length || !dueDate) {
      res.status(400).json({ success: false, message: 'Client, itemized lines, and due date are required.' });
      return;
    }

    const client = await Client.findById(clientId);
    if (!client) {
      res.status(404).json({ success: false, message: 'Client record not found' });
      return;
    }

    let projectTitle = '';
    if (projectId) {
      const proj = await Project.findById(projectId);
      if (proj) projectTitle = proj.title;
    }

    // Backend calculation of line items and totals
    const calculatedItems = items.map((it: any) => ({
      description: it.description,
      quantity: Number(it.quantity) || 1,
      unitPrice: Number(it.unitPrice) || 0,
      total: (Number(it.quantity) || 1) * (Number(it.unitPrice) || 0),
    }));

    const subtotal = calculatedItems.reduce((sum: number, it: any) => sum + it.total, 0);
    const taxRate = Number(taxPercent) || 18;
    const taxAmount = (subtotal * taxRate) / 100;
    const discount = Number(discountAmount) || 0;
    const totalAmount = subtotal + taxAmount - discount;
    const balanceAmount = totalAmount;

    const invoiceNumber = await generateNextInvoiceNumber();

    const invoice = await Invoice.create({
      invoiceNumber,
      clientId: client._id,
      clientName: client.organizationName,
      clientEmail: client.email,
      clientAddress: client.billingAddress?.street ? `${client.billingAddress.street}, ${client.billingAddress.city || ''}` : '',
      projectId: projectId || undefined,
      projectTitle,
      items: calculatedItems,
      subtotal,
      taxPercent: taxRate,
      taxAmount,
      discountAmount: discount,
      totalAmount,
      paidAmount: 0,
      balanceAmount,
      dueDate: new Date(dueDate),
      status: 'Issued',
      notes,
    });

    await logAudit(
      req.user?._id?.toString() || 'system',
      'CREATE_INVOICE',
      'Invoice',
      invoice._id.toString(),
      { invoiceNumber, totalAmount, clientName: client.organizationName },
      req.ip || '127.0.0.1'
    );

    res.status(201).json({ success: true, message: 'Invoice issued successfully', invoice });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error generating invoice' });
  }
};

export const recordPaymentAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { amount, paymentMethod, transactionReference, notes } = req.body;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      res.status(404).json({ success: false, message: 'Invoice not found' });
      return;
    }

    const payAmount = Number(amount);
    if (!payAmount || payAmount <= 0) {
      res.status(400).json({ success: false, message: 'Valid payment amount is required.' });
      return;
    }

    const paymentId = `PAY-${Date.now().toString().slice(-6)}`;
    invoice.payments.push({
      paymentId,
      amount: payAmount,
      paymentDate: new Date(),
      paymentMethod: paymentMethod || 'Bank Transfer',
      transactionReference: transactionReference || 'REF-CONFIRMED',
      notes,
      recordedBy: req.user?.name || 'Finance Staff',
    });

    invoice.paidAmount = (invoice.paidAmount || 0) + payAmount;
    invoice.balanceAmount = Math.max(0, invoice.totalAmount - invoice.paidAmount);

    if (invoice.balanceAmount <= 0) {
      invoice.status = 'Paid';
    } else if (invoice.paidAmount > 0) {
      invoice.status = 'Partially Paid';
    }

    await invoice.save();

    await logAudit(
      req.user?._id?.toString() || 'system',
      'RECORD_PAYMENT',
      'Invoice',
      String(id),
      { paymentId, amount: payAmount, remainingBalance: invoice.balanceAmount },
      req.ip || '127.0.0.1'
    );

    res.json({ success: true, message: 'Payment recorded successfully', invoice });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error recording payment' });
  }
};

export const downloadInvoicePDF = async (req: Request, res: Response): Promise<void> => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      res.status(404).json({ success: false, message: 'Invoice not found' });
      return;
    }

    const pdfBuffer = await generateInvoicePDF({
      invoiceNumber: invoice.invoiceNumber,
      issueDate: invoice.issueDate,
      dueDate: invoice.dueDate,
      clientName: invoice.clientName,
      clientEmail: invoice.clientEmail,
      clientAddress: invoice.clientAddress,
      items: invoice.items,
      subtotal: invoice.subtotal,
      taxPercent: invoice.taxPercent,
      taxAmount: invoice.taxAmount,
      discountAmount: invoice.discountAmount,
      totalAmount: invoice.totalAmount,
      paidAmount: invoice.paidAmount,
      balanceAmount: invoice.balanceAmount,
      status: invoice.status,
      notes: invoice.notes,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${invoice.invoiceNumber}.pdf"`);
    res.send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error creating invoice PDF' });
  }
};

export const getQuotationsAdmin = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });
    res.json({ success: true, quotations });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching quotations' });
  }
};

export const createQuotationAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { clientName, clientEmail, clientCompany, items, taxPercent = 18, validDays = 30, notes } = req.body;

    const calculatedItems = (items || []).map((it: any) => ({
      description: it.description,
      quantity: Number(it.quantity) || 1,
      unitPrice: Number(it.unitPrice) || 0,
      total: (Number(it.quantity) || 1) * (Number(it.unitPrice) || 0),
    }));

    const subtotal = calculatedItems.reduce((sum: number, it: any) => sum + it.total, 0);
    const taxRate = Number(taxPercent) || 18;
    const taxAmount = (subtotal * taxRate) / 100;
    const totalAmount = subtotal + taxAmount;

    const quotationNumber = await generateNextQuotationNumber();
    const validUntil = new Date(Date.now() + (Number(validDays) || 30) * 86400000);

    const quotation = await Quotation.create({
      quotationNumber,
      clientName,
      clientEmail: clientEmail.toLowerCase().trim(),
      clientCompany,
      items: calculatedItems,
      subtotal,
      taxPercent: taxRate,
      taxAmount,
      totalAmount,
      validUntil,
      status: 'Sent',
      notes,
    });

    res.status(201).json({ success: true, message: 'Quotation prepared and sent', quotation });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error preparing quotation' });
  }
};
