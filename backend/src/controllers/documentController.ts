import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { DocumentTemplate } from '../models/DocumentTemplate.js';
import { EmployeeDocumentRecord } from '../models/EmployeeDocument.js';
import { generateLetterPDF } from '../utils/pdfGenerator.js';
import { logAudit } from '../utils/audit.js';

export const generateNextDocumentNumber = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await EmployeeDocumentRecord.countDocuments();
  return `WTE-DOC-${year}-${String(count + 1).padStart(4, '0')}`;
};

export const getTemplatesAdmin = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    let templates = await DocumentTemplate.find();
    if (templates.length === 0) {
      // Seed initial enterprise templates
      templates = await DocumentTemplate.create([
        {
          title: 'Official Internship Offer Letter',
          type: 'Internship Offer Letter',
          description: 'Issued to prospective technical interns upon successful assessment.',
          bodyTemplate: `Dear {{recipient_name}},\n\nOn behalf of WEENGINEERSTECH, we are pleased to offer you an appointment as a Software Engineering Intern within our {{department}} department starting on {{start_date}}.\n\nDuring this internship, you will participate in enterprise web systems architecture, collaborative code reviews, and production software deliverables under the supervision of {{reporting_manager}}.\n\nWe trust that your tenure with us will prove mutually rewarding, insightful, and professionally fulfilling.\n\nPlease sign and return a duplicate copy of this letter as confirmation of your acceptance.`,
          defaultSignatoryName: 'Director of Talent & Operations',
          defaultSignatoryDesignation: 'Director — People & Culture',
          placeholders: ['recipient_name', 'department', 'start_date', 'reporting_manager'],
        },
        {
          title: 'Appointment Letter',
          type: 'Appointment Letter',
          description: 'Official corporate appointment letter confirming regular employment terms.',
          bodyTemplate: `Dear {{recipient_name}},\n\nSubsequent to your recent interviews and performance evaluations, WEENGINEERSTECH is delighted to appoint you as {{designation}} in our {{department}} division effective from {{joining_date}}.\n\nYour compensation, professional responsibilities, and performance milestones will adhere to the terms agreed upon. You will report directly to {{reporting_manager}}.\n\nWe welcome you to our engineering family and look forward to your valuable contributions towards our continuous innovation and client success.`,
          defaultSignatoryName: 'Head of Engineering',
          defaultSignatoryDesignation: 'Executive Director & CTO',
          placeholders: ['recipient_name', 'designation', 'department', 'joining_date', 'reporting_manager'],
        },
        {
          title: 'Experience & Relieving Certificate',
          type: 'Experience Certificate',
          description: 'Formal experience letter certifying completed service period and conduct.',
          bodyTemplate: `TO WHOMSOEVER IT MAY CONCERN\n\nThis is to certify that {{recipient_name}} (Employee ID: {{employee_id}}) was employed with WEENGINEERSTECH as {{designation}} from {{start_date}} to {{end_date}}.\n\nDuring their tenure with us, {{recipient_name}} demonstrated exemplary technical skill, professional integrity, and diligence in delivering critical enterprise projects.\n\nWe thank {{recipient_name}} for their contributions and wish them the very best in all future endeavors.`,
          defaultSignatoryName: 'Director of Human Resources',
          defaultSignatoryDesignation: 'HR & Administrative Director',
          placeholders: ['recipient_name', 'employee_id', 'designation', 'start_date', 'end_date'],
        },
      ]);
    }

    res.json({ success: true, templates });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching templates' });
  }
};

export const getIssuedDocumentsAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, type, status } = req.query;
    const filter: any = {};
    if (employeeId) filter.employeeId = employeeId;
    if (type && type !== 'all') filter.type = type;
    if (status && status !== 'all') filter.status = status;

    const documents = await EmployeeDocumentRecord.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, documents });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching documents' });
  }
};

export const issueDocumentAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      title,
      type,
      employeeId,
      recipientName,
      recipientEmail,
      recipientDesignation,
      recipientAddress,
      subject,
      bodyParagraphs,
      signatoryName,
      signatoryDesignation,
      autoApprove = true,
    } = req.body;

    if (!title || !type || !recipientName || !recipientEmail || !bodyParagraphs) {
      res.status(400).json({ success: false, message: 'Missing required document fields.' });
      return;
    }

    const documentNumber = await generateNextDocumentNumber();
    const paragraphs = Array.isArray(bodyParagraphs) ? bodyParagraphs : [String(bodyParagraphs)];

    const document = await EmployeeDocumentRecord.create({
      documentNumber,
      title,
      type,
      employeeId,
      recipientName,
      recipientEmail,
      renderedContent: paragraphs.join('\n\n'),
      signatoryName: signatoryName || 'Authorized Signatory',
      signatoryDesignation: signatoryDesignation || 'Director of Operations',
      issueDate: new Date(),
      status: autoApprove ? 'Issued' : 'Pending Approval',
      approvedBy: autoApprove ? (req.user?.name || 'Administrator') : undefined,
      approvedAt: autoApprove ? new Date() : undefined,
    });

    await logAudit(
      req.user?._id?.toString() || 'system',
      'ISSUE_DOCUMENT',
      'EmployeeDocumentRecord',
      document._id.toString(),
      { documentNumber, type, recipientName },
      req.ip || '127.0.0.1'
    );

    res.status(201).json({ success: true, message: 'Official document generated and registered successfully.', document });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error issuing document' });
  }
};

export const downloadDocumentPDF = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const doc = await EmployeeDocumentRecord.findById(req.params.id);
    if (!doc) {
      res.status(404).json({ success: false, message: 'Document not found' });
      return;
    }

    const paragraphs = doc.renderedContent.split('\n\n').filter(Boolean);

    const pdfBuffer = await generateLetterPDF({
      referenceNumber: doc.documentNumber,
      title: doc.title,
      date: doc.issueDate,
      recipientName: doc.recipientName,
      recipientDesignation: doc.metadata?.recipientDesignation,
      recipientAddress: doc.metadata?.recipientAddress,
      subject: doc.title,
      bodyParagraphs: paragraphs.length ? paragraphs : [doc.renderedContent],
      signatoryName: doc.signatoryName,
      signatoryDesignation: doc.signatoryDesignation,
      companyName: 'WEENGINEERSTECH',
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${doc.documentNumber}-${doc.recipientName.replace(/\s+/g, '_')}.pdf"`);
    res.send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error generating PDF' });
  }
};

