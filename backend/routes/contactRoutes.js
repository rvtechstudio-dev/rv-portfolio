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

async function sendEnquiryNotification(enquiry) {
  const emailUser = process.env.EMAIL_USER || process.env.GMAIL_USER;
  const emailPass = process.env.EMAIL_PASS || process.env.GMAIL_APP_PASSWORD;
  const adminEmail = process.env.ADMIN_EMAIL || emailUser;

  if (!emailUser || !emailPass) {
    console.warn('Email notification skipped: EMAIL_USER or EMAIL_PASS is not set in backend/.env');
    return { sent: false, reason: 'missing_credentials' };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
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
    subject: `New Project Enquiry from ${enquiry.name} (${enquiry.service || 'General'})`,
    html: `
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
    `,
  });

  return { sent: true };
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