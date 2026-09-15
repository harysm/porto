'use client';

import { useState, useEffect, useRef, useCallback, FormEvent } from 'react';
import styles from './ContactModal.module.css';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const cardRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened & lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setStatus('idle');
    setErrorMessage('');
    onClose();
  }, [onClose]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  // Submit handler: sends background request to /api/contact (Web3Forms)
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setBotcheck('');
      } else {
        setStatus('error');
        setErrorMessage(
          data.message || 'Failed to send message. Please try again or copy my email directly.'
        );
      }
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
      setErrorMessage(
        'Unable to connect to the email service. Please check your internet connection or email directly.'
      );
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('haryswork06@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`}
      onClick={(e) => {
        if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
          handleClose();
        }
      }}
      aria-modal="true"
      role="dialog"
    >
      <div ref={cardRef} className={styles.modalCard}>
        <button
          type="button"
          onClick={handleClose}
          className={styles.closeButton}
          aria-label="Close modal"
        >
          ✕
        </button>

        <p className={styles.eyebrow}>/ Get In Touch</p>
        <h3 className={styles.title}>LET&apos;S BUILD SOMETHING MEMORABLE.</h3>
        <p className={styles.subtitle}>
          Have an ambitious project, an exciting opportunity, or just want to connect? Send me a
          direct message.
        </p>

        {status === 'success' ? (
          <div className={styles.successCard}>
            <div className={styles.successIcon}>✓</div>
            <h4 className={styles.successTitle}>MESSAGE DELIVERED</h4>
            <p className={styles.successDesc}>
              Thank you! Your message has been sent directly to Harys&apos;s inbox. I will review it
              and get back to you shortly.
            </p>
            <button type="button" onClick={handleClose} className={styles.successButton}>
              DONE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Honeypot field for spam bots */}
            <input
              type="text"
              name="botcheck"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
              className={styles.honeypot}
              tabIndex={-1}
              autoComplete="off"
            />

            {status === 'error' && (
              <div className={styles.errorMessage}>
                <span>⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="modal-name" className={styles.label}>
                Your Name
              </label>
              <input
                ref={nameInputRef}
                id="modal-name"
                type="text"
                required
                disabled={status === 'submitting'}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="modal-email" className={styles.label}>
                Your Email
              </label>
              <input
                id="modal-email"
                type="email"
                required
                disabled={status === 'submitting'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="modal-message" className={styles.label}>
                Project Details / Message
              </label>
              <textarea
                id="modal-message"
                required
                disabled={status === 'submitting'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea, timeline, or scope..."
                className={styles.textarea}
              />
            </div>

            <div className={styles.actions}>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className={styles.submitButton}
              >
                {status === 'submitting' ? (
                  <>
                    <span className={styles.spinner} />
                    <span>SENDING...</span>
                  </>
                ) : (
                  'SEND →'
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyEmailButton}
              >
                {copied ? '✓ COPIED!' : 'COPY EMAIL'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
