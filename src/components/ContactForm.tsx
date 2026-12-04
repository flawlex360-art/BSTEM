'use client';

import { useState } from 'react';
import { Send, MessageCircle, CheckCircle2 } from 'lucide-react';

interface ContactFormProps {
  email: string;
  phoneNumber: string;
}

export default function ContactForm({ email, phoneNumber }: ContactFormProps) {
  const [name, setName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submittedVia, setSubmittedVia] = useState<'email' | 'whatsapp' | null>(null);

  const buildBody = () =>
    `Hello Kpando Anglican STEM Club,\n\nName: ${name}\nContact: ${senderContact}\nTopic: ${topic}\n\nMessage:\n${message}`;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[KASC Website] ${topic} - ${name}`);
    const body = encodeURIComponent(buildBody());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSubmittedVia('email');
  };

  const handleWhatsApp = () => {
    const cleanPhone = phoneNumber.replace(/[^\d]/g, '');
    const text = encodeURIComponent(buildBody());
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmittedVia('whatsapp');
  };

  return (
    <div className="card-static" style={{ padding: '2.25rem' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>Send Us a Message</h2>
      <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '1.75rem' }}>
        Fill in the details below to reach the club patrons quickly via email or WhatsApp.
      </p>

      {submittedVia && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            padding: '1rem 1.15rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--primary-soft)',
            border: '1px solid var(--primary-border)',
            color: 'var(--foreground)',
            marginBottom: '1.5rem',
            fontSize: '0.92rem',
          }}
        >
          <CheckCircle2 size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Message ready!</strong> Your{' '}
            {submittedVia === 'whatsapp' ? 'WhatsApp chat' : 'email draft'} has been opened with your inquiry details.
          </div>
        </div>
      )}

      <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
        <div>
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Ama Mensah"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <label htmlFor="contact-info">Email or Phone Number</label>
            <input
              id="contact-info"
              type="text"
              required
              value={senderContact}
              onChange={(e) => setSenderContact(e.target.value)}
              placeholder="e.g., +233 59 000 0000"
            />
          </div>

          <div>
            <label htmlFor="contact-topic">Subject / Topic</label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Student Membership">Student Membership</option>
              <option value="Partnership & Donations">Partnership &amp; Donations</option>
              <option value="Educator Training & Workshops">Educator Training &amp; Workshops</option>
              <option value="Excursions & Events">Excursions &amp; Events</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us how you would like to connect or support our STEM learners..."
          />
        </div>

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            <Send size={16} />
            <span>Send via Email</span>
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="btn btn-secondary"
            style={{ flex: 1 }}
            disabled={!name.trim() || !message.trim()}
          >
            <MessageCircle size={16} />
            <span>Send via WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  );
}
