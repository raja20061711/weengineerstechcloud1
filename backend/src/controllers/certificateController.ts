import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { Certificate } from '../models/Certificate.js';
import { generateQRCodeDataUrl } from '../utils/qrGenerator.js';
import { generateCertificatePDF } from '../utils/pdfGenerator.js';
import { logAudit } from '../utils/audit.js';

export const generateNextCertificateId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const prefix = `WTE-CERT-${year}-`;
  const existing = await Certificate.find({ certificateId: { $regex: `^${prefix}` } })
    .select('certificateId')
    .lean();

  let maxNum = 0;
  for (const item of existing) {
    const suffix = item.certificateId.slice(prefix.length);
    const parsed = parseInt(suffix, 10);
    if (!Number.isNaN(parsed) && parsed > maxNum) {
      maxNum = parsed;
    }
  }
  return `${prefix}${String(maxNum + 1).padStart(4, '0')}`;
};

// PUBLIC VERIFICATION ENDPOINT (/api/v1/public/verify-certificate/:certificateId)
export const verifyCertificatePublic = async (req: Request, res: Response): Promise<void> => {
  try {
    const certId = String(req.params.certificateId || '').toUpperCase().trim();
    const cert = await Certificate.findOne({ certificateId: certId });

    if (!cert) {
      res.status(404).json({
        success: false,
        valid: false,
        message: 'No official certificate was found matching this identification number. Please verify the credentials entered.',
      });
      return;
    }

    // Return non-sensitive, verified details only
    res.json({
      success: true,
      valid: cert.status === 'valid',
      certificate: {
        certificateId: cert.certificateId,
        recipientName: cert.recipientName,
        type: cert.type,
        internshipOrProjectTitle: cert.internshipOrProjectTitle,
        role: cert.role,
        startDate: cert.startDate,
        completionDate: cert.completionDate,
        issueDate: cert.issueDate,
        status: cert.status,
        revocationReason: cert.status === 'revoked' ? cert.revocationReason : undefined,
        issuingOrganization: cert.metadata?.organizationName || 'WEENGINEERSTECH',
        authorizedSignatory: cert.authorizedSignatory,
        authorizedDesignation: cert.authorizedDesignation,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error processing certificate verification' });
  }
};

// ADMIN / AUTHORIZED ENDPOINTS
export const getCertificatesAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { search, type, status } = req.query;
    const filter: any = {};
    if (type && type !== 'all') filter.type = type;
    if (status && status !== 'all') filter.status = status;
    if (search) {
      filter.$or = [
        { certificateId: { $regex: String(search), $options: 'i' } },
        { recipientName: { $regex: String(search), $options: 'i' } },
        { internshipOrProjectTitle: { $regex: String(search), $options: 'i' } },
      ];
    }

    const certificates = await Certificate.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, certificates });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching certificates' });
  }
};

export const issueCertificateAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      recipientName,
      recipientEmail,
      type,
      internshipOrProjectTitle,
      role,
      startDate,
      completionDate,
      authorizedSignatory,
      authorizedDesignation,
      organizationName,
      templateId,
      customBackgroundImage,
    } = req.body;

    const cleanRecipientName = String(recipientName || '').trim();
    const cleanRecipientEmail = String(recipientEmail || '').toLowerCase().trim();
    const cleanTitle = String(internshipOrProjectTitle || '').trim();
    const cleanRole = String(role || '').trim();

    if (!cleanRecipientName || !cleanRecipientEmail || !cleanTitle || !cleanRole || !completionDate) {
      res.status(400).json({ success: false, message: 'Please provide all required certificate fields.' });
      return;
    }

    const certificateId = await generateNextCertificateId();
    const requestOrigin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
    const frontendBaseUrl =
      (process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',')[0].trim() : '') ||
      requestOrigin ||
      'http://localhost:5174';
    const cleanBase = frontendBaseUrl.replace(/\/+$/, '');
    const verificationUrl = `${cleanBase}/verify/${certificateId}`;

    const qrCodeDataUrl = await generateQRCodeDataUrl(verificationUrl);

    const metadata: Record<string, any> = {};
    if (organizationName) metadata.organizationName = String(organizationName).trim();
    if (templateId) metadata.templateId = String(templateId).trim();
    if (customBackgroundImage) metadata.customBackgroundImage = String(customBackgroundImage);

    const certificate = await Certificate.create({
      certificateId,
      recipientName: cleanRecipientName,
      recipientEmail: cleanRecipientEmail,
      type: type || 'Internship Completion',
      internshipOrProjectTitle: cleanTitle,
      role: cleanRole,
      startDate: startDate ? new Date(startDate) : undefined,
      completionDate: new Date(completionDate),
      issueDate: new Date(),
      authorizedSignatory: String(authorizedSignatory || '').trim() || 'Balanavin S (D.C.E)',
      authorizedDesignation: String(authorizedDesignation || '').trim() || 'Chief Executive Officer (CEO)',
      verificationUrl,
      qrCodeDataUrl,
      status: 'valid',
      metadata: Object.keys(metadata).length > 0 ? metadata : undefined,
    });

    await logAudit(
      req.user?._id?.toString() || 'system',
      'ISSUE_CERTIFICATE',
      'Certificate',
      certificate._id.toString(),
      { certificateId, recipientName: cleanRecipientName, type },
      req.ip || '127.0.0.1'
    );

    res.status(201).json({
      success: true,
      message: 'Certificate generated and verified successfully.',
      certificate,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error issuing certificate' });
  }
};

export const updateCertificateAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const cert = await Certificate.findById(id);
    if (!cert) {
      res.status(404).json({ success: false, message: 'Certificate record not found' });
      return;
    }

    const {
      recipientName,
      recipientEmail,
      type,
      internshipOrProjectTitle,
      role,
      startDate,
      completionDate,
      authorizedSignatory,
      authorizedDesignation,
      organizationName,
      templateId,
      customBackgroundImage,
    } = req.body;

    if (recipientName !== undefined && String(recipientName).trim()) {
      cert.recipientName = String(recipientName).trim();
    }
    if (recipientEmail !== undefined && String(recipientEmail).trim()) {
      cert.recipientEmail = String(recipientEmail).toLowerCase().trim();
    }
    if (type !== undefined) cert.type = type;
    if (internshipOrProjectTitle !== undefined && String(internshipOrProjectTitle).trim()) {
      cert.internshipOrProjectTitle = String(internshipOrProjectTitle).trim();
    }
    if (role !== undefined && String(role).trim()) {
      cert.role = String(role).trim();
    }
    if (startDate !== undefined) {
      cert.startDate = startDate ? new Date(startDate) : undefined;
    }
    if (completionDate !== undefined && completionDate) {
      cert.completionDate = new Date(completionDate);
    }
    if (authorizedSignatory !== undefined && String(authorizedSignatory).trim()) {
      cert.authorizedSignatory = String(authorizedSignatory).trim();
    }
    if (authorizedDesignation !== undefined && String(authorizedDesignation).trim()) {
      cert.authorizedDesignation = String(authorizedDesignation).trim();
    }

    if (organizationName !== undefined || templateId !== undefined || customBackgroundImage !== undefined) {
      const nextMeta = { ...(cert.metadata || {}) };
      if (organizationName !== undefined) nextMeta.organizationName = String(organizationName).trim();
      if (templateId !== undefined) nextMeta.templateId = String(templateId).trim();
      if (customBackgroundImage !== undefined) nextMeta.customBackgroundImage = customBackgroundImage || undefined;
      cert.metadata = nextMeta;
      cert.markModified('metadata');
    }

    await cert.save();

    await logAudit(
      req.user?._id?.toString() || 'system',
      'UPDATE_CERTIFICATE',
      'Certificate',
      String(id),
      { certificateId: cert.certificateId, recipientName: cert.recipientName },
      req.ip || '127.0.0.1'
    );

    res.json({ success: true, message: 'Certificate updated successfully.', certificate: cert });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating certificate' });
  }
};

export const downloadCertificatePDF = async (req: Request, res: Response): Promise<void> => {
  try {
    const certId = String(req.params.certificateId || '').toUpperCase().trim();
    const cert = await Certificate.findOne({ certificateId: certId });
    if (!cert) {
      res.status(404).json({ success: false, message: 'Certificate not found' });
      return;
    }

    const pdfBuffer = await generateCertificatePDF({
      certificateId: cert.certificateId,
      recipientName: cert.recipientName,
      type: cert.type,
      title: cert.internshipOrProjectTitle,
      role: cert.role,
      startDate: cert.startDate,
      completionDate: cert.completionDate,
      issueDate: cert.issueDate,
      verificationUrl: cert.verificationUrl,
      signatoryName: cert.authorizedSignatory,
      signatoryDesignation: cert.authorizedDesignation,
      companyName: cert.metadata?.organizationName || 'WEENGINEERSTECH',
      templateId: cert.metadata?.templateId,
      customBackgroundImage: cert.metadata?.customBackgroundImage,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${cert.certificateId}-${cert.recipientName.replace(/\s+/g, '_')}.pdf"`);
    res.send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error generating certificate PDF' });
  }
};

export const revokeCertificateAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const cert = await Certificate.findById(id);
    if (!cert) {
      res.status(404).json({ success: false, message: 'Certificate record not found' });
      return;
    }

    cert.status = 'revoked';
    cert.revocationReason = reason || 'Revoked by authorized governance.';
    await cert.save();

    await logAudit(
      req.user?._id?.toString() || 'system',
      'REVOKE_CERTIFICATE',
      'Certificate',
      String(id),
      { certificateId: cert.certificateId, reason: cert.revocationReason },
      req.ip || '127.0.0.1'
    );

    res.json({ success: true, message: 'Certificate status marked as Revoked', certificate: cert });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error revoking certificate' });
  }
};
