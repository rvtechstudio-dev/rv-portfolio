const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const ContactImport = require('../models/Contact');

const fallbackSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, trim: true, default: '' },
  service: { type: String, trim: true, default: '' },
  budget: { type: String, trim: true, default: '' },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

function getContactModel() {
  if (typeof ContactImport === 'function' && typeof ContactImport.create === 'function') {
    return ContactImport;
  }
  if (
    ContactImport &&
    typeof ContactImport.Contact === 'function' &&
    typeof ContactImport.Contact.create === 'function'
  ) {
    return ContactImport.Contact;
  }
  if (mongoose.models && typeof mongoose.models.Contact === 'function') {
    return mongoose.models.Contact;
  }
  return mongoose.model('Contact', fallbackSchema);
}

function buildEnquiryHtml(enquiry) {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
      <h2>New Enquiry — RV Tech Studio</h2>
      <p><strong>Name:</strong> ${enquiry.name}</p>
      <p><strong>Email:</strong> ${enquiry.email}</p>
      <p><strong>Phone:</strong> ${enquiry.phone || 'Not provided'}</p>
      <p><strong>Service:</strong> ${enquiry.service || 'Not selected'}</p>
      <p><strong>Estimated Budget:</strong> ${enquiry.budget || 'Not selected'}</p>
      <p><strong>Project Details:</strong></p>
      <p style="background:#f4f4f4;padding:12px;border-radius:6px;">${enquiry.message}</p>
    </div>
  `;
}

async function sendEnquiryNotification(enquiry) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const emailUser = process.env.EMAIL_USER || process.env.GMAIL_USER;
  const emailPass = process.env.EMAIL_PASS || process.env.GMAIL_APP_PASSWORD;
  const adminEmail = process.env.ADMIN_EMAIL || emailUser;
  const fromEmail = process.env.FROM_EMAIL || 'onboarding@resend.dev';

  const subject = `New Project Enquiry from ${enquiry.name} (${enquiry.service || 'General'})`;
  const html = buildEnquiryHtml(enquiry);

  // Primary: Resend HTTP API (works reliably on Render over HTTPS port 443)
  if (resendApiKey) {
    if (!adminEmail) {
      console.warn('Email notification skipped: ADMIN_EMAIL or EMAIL_USER is not set');
      return { sent: false, reason: 'missing_recipient' };
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          from: `RV Tech Studio <${fromEmail}>`,
          to: [adminEmail],
          reply_to: enquiry.email,
          subject,
          html,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Resend API error (${response.status}): ${errText}`);
      }

      return { sent: true, provider: 'resend' };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // Fallback: Gmail SMTP via Nodemailer
  if (!emailUser || !emailPass) {
    console.warn(
      'Email notification skipped: RESEND_API_KEY or EMAIL_USER/EMAIL_PASS is not set'
    );
    return { sent: false, reason: 'missing_credentials' };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  await transporter.sendMail({
    from: `"RV Tech Studio" <${emailUser}>`,
    to: adminEmail,
    replyTo: enquiry.email,
    subject,
    html,
  });

  return { sent: true, provider: 'gmail_smtp' };
}

// POST new enquiry from Contact page
router.post('/', async (req, res) => {
  try {
    const Contact = getContactModel();

    const nameValue = String(req.body.name || req.body.fullName || '').trim();
    const emailValue = String(req.body.email || '').trim();
    const phoneValue = String(req.body.phone || '').trim();
    const serviceValue = String(req.body.service || req.body.serviceRequired || '').trim();
    const budgetValue = String(req.body.budget || req.body.estimatedBudget || '').trim();
    const messageValue = String(
      req.body.message || req.body.projectDescription || ''
    ).trim();

    if (!nameValue || !emailValue || !messageValue) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and project description/message are required.',
      });
    }

    const newEnquiry = await Contact.create({
      name: nameValue,
      email: emailValue,
      phone: phoneValue,
      service: serviceValue,
      budget: budgetValue,
      message: messageValue,
    });

    let emailStatus = { sent: false };
    try {
      emailStatus = await sendEnquiryNotification(newEnquiry);
    } catch (mailError) {
      console.error('Error sending enquiry email notification:', mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      emailSent: emailStatus.sent,
      enquiry: newEnquiry,
    });
  } catch (error) {
    console.error('Error saving contact enquiry:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit enquiry',
    });
  }
});

// GET all enquiries for Admin Dashboard
router.get('/', async (req, res) => {
  try {
    const Contact = getContactModel();
    const enquiries = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, enquiries });
  } catch (error) {
    console.error('Error fetching contact enquiries:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch enquiries',
    });
  }
});

// DELETE enquiry by ID
router.delete('/:id', async (req, res) => {
  try {
    const Contact = getContactModel();
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    return res.status(200).json({ success: true, message: 'Enquiry deleted' });
  } catch (error) {
    console.error('Error deleting contact enquiry:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete enquiry',
    });
  }
});

module.exports = router;