import type { APIRoute } from 'astro';
import { Resend } from 'resend';

// Sends mail on request; every other route is prerendered.
export const prerender = false;

const CONTACT_EMAIL = import.meta.env.CONTACT_EMAIL || 'stedamb@gmail.com';
const resend = new Resend(import.meta.env.RESEND_API_KEY);

/** Same limits as the form (src/components/blocks/ContactForm.astro). */
const LIMITS = {
  name: [2, 100],
  email: [3, 200],
  subject: [2, 150],
  message: [10, 5000],
} as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Fields = Record<keyof typeof LIMITS, string>;

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!
  );

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request, redirect }) => {
  // The form posts JSON when JavaScript runs, and a plain form post without it.
  const isJson = request.headers.get('content-type')?.includes('application/json');
  const reply = (ok: boolean, message: string, status: number) =>
    isJson ? json({ message }, status) : redirect(ok ? '/?sent=1#contact' : '/#contact', 303);

  let input: Record<string, unknown>;
  try {
    input = isJson
      ? await request.json()
      : Object.fromEntries((await request.formData()).entries());
  } catch {
    return reply(false, 'Invalid request.', 400);
  }

  // Honeypot: a bot filled in the hidden field. Look successful, send nothing.
  if (typeof input.website === 'string' && input.website !== '') {
    return reply(true, "Thank you for your message! I'll get back to you soon.", 200);
  }

  const fields = {} as Fields;
  for (const [key, [min, max]] of Object.entries(LIMITS) as [
    keyof Fields,
    readonly [number, number],
  ][]) {
    const value = typeof input[key] === 'string' ? input[key].trim() : '';
    if (value.length < min || value.length > max) {
      return reply(false, `Please check the ${key} field.`, 400);
    }
    fields[key] = value;
  }
  if (!EMAIL.test(fields.email)) {
    return reply(false, 'Please enter a valid email address.', 400);
  }

  const safe = Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, escapeHtml(value)])
  ) as Fields;

  try {
    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: CONTACT_EMAIL,
      replyTo: fields.email,
      // Plain text in the subject line: no line breaks.
      subject: `Portfolio Contact: ${fields.subject.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\nSubject: ${fields.subject}\n\n${fields.message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px;">
            <p><strong>Name:</strong> ${safe.name}</p>
            <p><strong>Email:</strong> ${safe.email}</p>
            <p><strong>Subject:</strong> ${safe.subject}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: white; padding: 15px; border-radius: 5px;">
              ${safe.message.replace(/\n/g, '<br>')}
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return reply(false, 'Failed to send message.', 502);
    }
    return reply(true, "Thank you for your message! I'll get back to you soon.", 200);
  } catch (err) {
    console.error('Error processing contact form:', err);
    return reply(false, 'There was an error processing your request.', 500);
  }
};
