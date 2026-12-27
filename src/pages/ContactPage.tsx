import { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { navigateTo } from '../lib/router';
import { CONTACT_EMAIL, SITE_URL, canonicalUrl } from '../lib/site';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Question or feedback about Math Solver');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Math Solver',
        url: canonicalUrl('/contact'),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: canonicalUrl('/contact') },
        ],
      },
    ],
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setStatusMessage('Please write a brief message before opening your email client.');
      return;
    }

    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Reply email: ${email.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject.trim() || 'Math Solver Inquiry'
    )}&body=${encodeURIComponent(bodyLines)}`;

    setStatusMessage(
      'Your default email app should now open with your drafted message. If it does not, email us directly using the address shown below.'
    );
    window.location.href = mailtoHref;
  };

  return (
    <>
      <SeoHead
        title="Contact Us — Math Solver"
        description="Get in touch with Math Solver to report a calculation edge case, suggest a new maths guide, or ask a privacy question via email."
        path="/contact"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex items-center gap-2">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="hover:text-slate-900"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-800 font-medium">
              Contact
            </li>
          </ol>
        </nav>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Contact us
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Spotted an edge case in the solver, noticed a typo in a guide, or have a suggestion for a
          new topic? Because this site runs without a backend server, submitting the form below
          prepares a message in your own email app.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Include the expression or equation if reporting a solver issue."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>

          {statusMessage && (
            <p className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-xs leading-relaxed text-sky-900">
              {statusMessage}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Compose email</span>
            </button>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </form>
      </div>
    </>
  );
}
