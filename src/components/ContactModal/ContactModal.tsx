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
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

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

  // Submit handler: opens pre-filled email client with rich template
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Harys,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent from your portfolio website.`
    );

    const mailtoUrl = `mailto:haryswork06@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;

    setStatus('success');
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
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
          <div className={styles.successMessage}>
            ✓ Opening your email client with your message prepared. Thank you!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="modal-name" className={styles.label}>
                Your Name
              </label>
              <input
                ref={nameInputRef}
                id="modal-name"
                type="text"
                required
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
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea, timeline, or scope..."
                className={styles.textarea}
              />
            </div>

            <div className={styles.actions}>
              <button type="submit" className={styles.submitButton}>
                SEND →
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
