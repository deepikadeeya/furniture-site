"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="font-medium text-green-800">Thanks for reaching out!</p>
        <p className="mt-1 text-sm text-green-700">
          We&apos;ve received your message and will get back to you within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">
            Name
          </label>
          <input id="name" required className="input" />
        </div>
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input id="email" type="email" required className="input" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="subject">
          Subject
        </label>
        <input id="subject" className="input" />
      </div>
      <div>
        <label className="label" htmlFor="message">
          Message
        </label>
        <textarea id="message" required rows={5} className="input" />
      </div>
      <button type="submit" className="btn-primary">
        Send message
      </button>
    </form>
  );
}
