'use client';
import { useState } from 'react';

const topics = ['Full-time role', 'Freelance project', 'Collaboration', 'Something else'];

/** Posts to the static copy of the form in /public/__forms.html so Netlify Forms can collect it and email the owner. */
export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('bot-field')) return; // honeypot filled: a bot
    setState('sending');
    try {
      const body = new URLSearchParams();
      data.forEach((v, k) => body.append(k, String(v)));
      const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); setState('sent');
    } catch { setState('error'); }
  }

  return (
    <form className="frm" name="contact" method="POST" onSubmit={onSubmit} noValidate={false}>
      <input type="hidden" name="form-name" value="contact" />
      <p className="sr" aria-hidden="true"><label>Do not fill this in <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label><span className="mono">Name</span><input name="name" required autoComplete="name" /></label>
      <label><span className="mono">Email</span><input name="email" type="email" required autoComplete="email" /></label>
      <label><span className="mono">What is this about</span>
        <select name="topic" defaultValue={topics[0]}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label><span className="mono">Message</span><textarea name="message" rows={5} required /></label>
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p className="frm-note" role="status" aria-live="polite">
        {state === 'sent' && 'Thanks, your message was sent. I will reply by email.'}
        {state === 'error' && 'Sorry, that did not send. Please use the WhatsApp link or email instead.'}
      </p>
    </form>
  );
}
