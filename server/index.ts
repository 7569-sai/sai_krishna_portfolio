import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const INBOX_FILE = path.join(__dirname, 'data', 'inquiries.json');

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: '64kb' }));

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends ContactPayload {
  id: string;
  receivedAt: string;
  delivery: 'smtp' | 'backend_inbox';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateContactPayload(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: ContactPayload;
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: { form: 'Invalid request payload.' } };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please provide a valid email address.';
  }
  if (subject.length < 3 || subject.length > 160) {
    errors.subject = 'Subject must be between 3 and 160 characters.';
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, errors: {}, data: { name, email, subject, message } };
}

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  await fs.mkdir(path.dirname(INBOX_FILE), { recursive: true });
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INBOX_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(entry);
  await fs.writeFile(INBOX_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function isSmtpConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'portfolio-contact-api',
    smtpConfigured: isSmtpConfigured(),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', async (req: Request, res: Response) => {
  const validation = validateContactPayload(req.body);
  if (!validation.valid || !validation.data) {
    res.status(400).json({
      ok: false,
      message: 'Please correct the highlighted form fields.',
      errors: validation.errors,
    });
    return;
  }

  const { name, email, subject, message } = validation.data;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'nimmasaikrishna12@gmail.com';
  const entry: StoredInquiry = {
    id: `msg_${Date.now()}`,
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
    delivery: isSmtpConfigured() ? 'smtp' : 'backend_inbox',
  };

  if (isSmtpConfigured()) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== 'false',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: receiver,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portfolio Inquiry] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; padding: 20px; background: #0b1120; color: #e2e8f0; border-radius: 12px;">
            <h2 style="margin-top: 0; color: #60a5fa;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr style="border-color: #1e293b; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
      });

      await persistInquiry(entry);
      res.status(200).json({
        ok: true,
        delivery: 'smtp',
        message: `Email delivered to ${receiver}. Thank you for reaching out!`,
      });
      return;
    } catch (error) {
      console.error('SMTP delivery failed:', error);
      res.status(502).json({
        ok: false,
        message:
          'SMTP email delivery failed due to server mail configuration. Please email nimmasaikrishna12@gmail.com directly.',
      });
      return;
    }
  }

  try {
    await persistInquiry(entry);
    res.status(202).json({
      ok: true,
      delivery: 'backend_inbox',
      message:
        'Message recorded in the backend server inbox (server/data/inquiries.json). Live SMTP email relay is not configured in .env yet — use the direct email button if you also want to send via your mail app.',
    });
  } catch (error) {
    console.error('Failed to store inquiry:', error);
    res.status(500).json({
      ok: false,
      message: 'Backend could not store your message. Please contact nimmasaikrishna12@gmail.com directly.',
    });
  }
});

if (process.env.NODE_ENV === 'production' || process.argv.includes('--prod')) {
  const distDir = path.join(ROOT_DIR, 'dist');
  app.use(express.static(distDir));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Portfolio backend API listening on http://localhost:${PORT}`);
});
