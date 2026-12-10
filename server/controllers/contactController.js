import Contact from '../models/Contact.js';
import AppError from '../utils/AppError.js';
import { sendContactNotification } from '../services/mailService.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/contact
 * Validates payload, persists inquiry in MongoDB, and sends Nodemailer alert.
 */
export async function submitContact(req, res, next) {
  try {
    const {
      name = '',
      email = '',
      projectType = 'Interactive Flagship',
      budget = '$15k – $30k',
      message = '',
    } = req.body || {};

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanMessage = String(message).trim();

    if (cleanName.length < 2) {
      throw new AppError('Please enter your name (at least 2 characters).', 400);
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      throw new AppError('Please provide a valid work email address.', 400);
    }

    if (cleanMessage.length < 10) {
      throw new AppError(
        'Please include a brief description of at least 10 characters.',
        400
      );
    }

    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      projectType: String(projectType).trim() || 'Interactive Flagship',
      budget: String(budget).trim() || '$15k – $30k',
      message: cleanMessage,
    });

    let mailResult = { sent: false, skipped: false, error: null };
    try {
      mailResult = await sendContactNotification({
        name: contact.name,
        email: contact.email,
        projectType: contact.projectType,
        budget: contact.budget,
        message: contact.message,
        contactId: contact._id.toString(),
      });
    } catch (mailError) {
      mailResult = {
        sent: false,
        skipped: false,
        error: mailError.message || 'SMTP delivery failed',
      };
      console.warn('[mail] Notification failed:', mailResult.error);
    }

    contact.emailDispatched = Boolean(mailResult.sent);
    contact.emailError = mailResult.error;
    await contact.save();

    res.status(201).json({
      ok: true,
      id: contact._id,
      receivedAt: contact.createdAt,
      emailDispatched: contact.emailDispatched,
      message: 'Inquiry saved successfully. I will respond within 24 hours.',
    });
  } catch (error) {
    next(error);
  }
}
