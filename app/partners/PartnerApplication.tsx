'use client';

import { useRef, useState, type FormEvent } from 'react';
import { SUPPORT_EMAIL } from '@/lib/constants';

const inputStyle = 'mt-2 min-h-12 w-full rounded-xl border border-[#647fa9] bg-white px-4 py-3 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pv-stage-royal)]';
const roles = ['Secondary school', 'Tutorial centre', 'Teacher or education professional', 'Student ambassador', 'Educational organization'];
const fields = ['Name', 'Email', 'Partner type', 'Organization', 'Location', 'Interest'] as const;
const draftKey = 'pv_partner_enquiry_draft';
type Draft = Record<typeof fields[number], string>;

function readDraft(form: HTMLFormElement): Draft {
  const data = new FormData(form);
  return Object.fromEntries(fields.map(label => [label, String(data.get(label) ?? '').trim()])) as Draft;
}

export function PartnerApplication() {
  const formRef = useRef<HTMLFormElement>(null);
  const lastPrepared = useRef(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [emailHref, setEmailHref] = useState('');

  function notify(text: string, isError = false) {
    setMessage(text);
    setError(isError);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setEmailHref('');
    if (new FormData(form).get('Website')) {
      notify('Please review your fields and try again.', true);
      return;
    }
    const draft = readDraft(form);
    if (!draft.Name || !draft.Email || !roles.includes(draft['Partner type']) || !draft.Location || draft.Interest.length < 20) {
      notify('Please complete the required fields and describe your interest in at least 20 characters.', true);
      return;
    }
    if (Date.now() - lastPrepared.current < 1500) {
      notify('Please wait a moment before preparing another enquiry.', true);
      return;
    }
    lastPrepared.current = Date.now();
    const body = fields.map(label => `${label}: ${draft[label]}`).join('\n');
    setEmailHref(`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('PassVerse education partnership enquiry')}&body=${encodeURIComponent(body)}`);
    try {
      sessionStorage.setItem(draftKey, JSON.stringify(draft));
      notify('Your enquiry is prepared and saved in this browser tab. Open your email app to review and send it to PassVerse.');
    } catch {
      notify('Your enquiry is prepared. Browser storage is unavailable, so open your email app before leaving this page.');
    }
  }

  function restore() {
    try {
      const stored = sessionStorage.getItem(draftKey);
      if (!stored || !formRef.current) {
        notify('There is no saved enquiry in this browser tab.');
        return;
      }
      const draft = JSON.parse(stored) as Partial<Draft>;
      for (const name of fields) {
        const field = formRef.current.elements.namedItem(name);
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
          field.value = typeof draft[name] === 'string' ? draft[name] : '';
        }
      }
      setEmailHref('');
      notify('Saved enquiry restored. Review the details and prepare your email.');
    } catch {
      notify('The saved enquiry could not be restored. Please enter your details again.', true);
    }
  }

  function clear() {
    try { sessionStorage.removeItem(draftKey); }
    catch { notify('Browser storage could not be cleared. Please close this tab.', true); return; }
    formRef.current?.reset();
    setEmailHref('');
    notify('Saved enquiry cleared.');
  }

  return <form ref={formRef} onSubmit={submit} onChange={() => setEmailHref('')} className="pv-route-surface space-y-5 p-5 sm:p-8">
    <p className="text-sm leading-relaxed text-slate-700">Complete the fields to prepare an email enquiry. Your draft is saved in this browser tab, and you can review and send it using your email app.</p>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold">Full name<input name="Name" required maxLength={100} autoComplete="name" className={inputStyle}/></label>
      <label className="text-sm font-semibold">Email address<input name="Email" required type="email" maxLength={150} autoComplete="email" className={inputStyle}/></label>
      <label className="text-sm font-semibold">Partner type<select name="Partner type" required defaultValue="" className={inputStyle}><option value="" disabled>Select your role</option>{roles.map(role=><option key={role}>{role}</option>)}</select></label>
      <label className="text-sm font-semibold">School or organization (optional)<input name="Organization" maxLength={150} autoComplete="organization" className={inputStyle}/></label>
    </div>
    <label className="block text-sm font-semibold">City or state<input name="Location" required maxLength={100} className={inputStyle}/></label>
    <label className="block text-sm font-semibold">Tell us about your partnership interest<textarea name="Interest" required minLength={20} maxLength={800} rows={4} className={inputStyle}/></label>
    <div className="hidden" aria-hidden="true"><label>Leave this field empty<input name="Website" tabIndex={-1} autoComplete="off" /></label></div>
    <button type="submit" className="min-h-12 w-full rounded-[var(--radius-product-cta)] bg-[var(--color-pv-primary)] px-6 py-3 font-semibold text-white transition-colors hover:bg-[var(--color-pv-stage-royal)] focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">Prepare email enquiry</button>
    {message && <p role={error ? 'alert' : 'status'} className={`rounded-xl border p-3 text-sm leading-relaxed ${error ? 'border-red-200 bg-red-50 text-red-800' : 'border-blue-200 bg-blue-50 text-blue-900'}`}>{message}</p>}
    {emailHref && <a href={emailHref} className="flex min-h-12 w-full items-center justify-center rounded-xl border border-blue-700 px-4 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700">Open email app to review and send</a>}
    <div className="flex flex-wrap gap-x-5">
      <button type="button" onClick={restore} className="min-h-11 text-sm font-semibold text-blue-700 underline">Restore saved enquiry</button>
      <button type="button" onClick={clear} className="min-h-11 text-sm font-semibold text-slate-700 underline">Clear saved enquiry</button>
    </div>
    <p className="text-sm text-slate-700">If your email app does not open, you can email <a className="font-semibold text-blue-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> directly. An enquiry is received only once you send the email.</p>
  </form>;
}
