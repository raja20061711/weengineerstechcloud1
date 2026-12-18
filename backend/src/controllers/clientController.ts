import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Client } from '../models/Client.js';
import { Project } from '../models/Project.js';
import { Invoice } from '../models/Invoice.js';
import { SupportTicket } from '../models/SupportTicket.js';

export const generateNextClientId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await Client.countDocuments();
  return `WTE-CLI-${year}-${String(count + 1).padStart(4, '0')}`;
};

export const getClients = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { search, status } = req.query;
    const filter: any = {};
    if (status && status !== 'all') filter.status = status;
    if (search) {
      filter.$or = [
        { organizationName: { $regex: String(search), $options: 'i' } },
        { contactPerson: { $regex: String(search), $options: 'i' } },
        { email: { $regex: String(search), $options: 'i' } },
        { clientId: { $regex: String(search), $options: 'i' } },
      ];
    }

    const clients = await Client.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, clients });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching clients' });
  }
};

export const createClient = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { organizationName, contactPerson, email, phone, industry, billingAddress, assignedAccountManager, notes } = req.body;

    if (!organizationName || !contactPerson || !email || !phone) {
      res.status(400).json({ success: false, message: 'Organization name, contact person, email, and phone are required.' });
      return;
    }

    const clientId = await generateNextClientId();

    const client = await Client.create({
      clientId,
      organizationName,
      contactPerson,
      email: email.toLowerCase().trim(),
      phone,
      industry,
      billingAddress: billingAddress || {},
      assignedAccountManager: assignedAccountManager || 'Account Executive',
      status: 'active',
      notes,
    });

    res.status(201).json({ success: true, message: 'Client registered successfully', client });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error registering client' });
  }
};

export const updateClient = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!client) {
      res.status(404).json({ success: false, message: 'Client not found' });
      return;
    }
    res.json({ success: true, message: 'Client updated successfully', client });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating client' });
  }
};

// Client Portal Dashboard Endpoint
export const getClientPortalData = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Lookup client either by clientRef or user email
    let client = null;
    if (req.user?.clientRef) {
      client = await Client.findById(req.user.clientRef);
    }
    if (!client && req.user?.email) {
      client = await Client.findOne({ email: req.user.email.toLowerCase() });
    }

    if (!client) {
      // If client not yet linked to portal, return standard demo organization or empty state
      client = await Client.findOne().sort({ createdAt: -1 });
    }

    if (!client) {
      res.json({
        success: true,
        client: null,
        projects: [],
        invoices: [],
        tickets: [],
        totalOutstanding: 0,
      });
      return;
    }

    const [projects, invoices, tickets] = await Promise.all([
      Project.find({ clientId: client._id }).sort({ createdAt: -1 }),
      Invoice.find({ clientId: client._id }).sort({ issueDate: -1 }),
      SupportTicket.find({ clientId: client._id }).sort({ createdAt: -1 }),
    ]);

    const totalOutstanding = invoices.reduce((sum, inv) => sum + (inv.balanceAmount || 0), 0);

    res.json({
      success: true,
      client,
      projects,
      invoices,
      tickets,
      totalOutstanding,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching client portal data' });
  }
};

