'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Trophy, Smile, Mail, Phone, MapPin } from 'lucide-react';

const PHRASES = [
  'Building AI that matters',
  'Turning data into decisions',
  'From Sri Lanka to the world',
];

const TYPING_SPEED = 50;
const DELETING_SPEED = 30;
const DISPLAY_DURATION = 3000;
const PAUSE_DURATION = 1500;

const badgeVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  }),
};

const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Thufailahamed',
    icon: ExternalLink,
  },
  {
    label: 'Kaggle',
    href: 'https://www.kaggle.com/thufailahamed',
    icon: Trophy,
  },
  {
    label: 'HuggingFace',
    href: 'https://huggingface.co/ThufailAhamed',
    icon: Smile,
  },
  {
    label: 'thufailahamed627@gmail.com',
    href: 'mailto:thufailahamed627@gmail.com',
    icon: Mail,
  },
  {
    label: '+94 77 307 7446',
    href: 'tel:+94773077446',
    icon: Phone,
  },
  {
    label: '+91 97893 97182',
    href: 'tel:+919789397182',
    icon: Phone,
  },
  {
    label: 'Mawanella, Sri Lanka',
    href: 'https://maps.google.com/?q=Mawanella,Sri+Lanka',
    icon: MapPin,
  },
];

export default function HeaderCell() {
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, DISPLAY_DURATION);
      return () => clearTimeout(pauseTimer);
    }

    const currentPhrase = PHRASES[phraseIndex];

    if (!isDeleting) {
      if (typedText.length < currentPhrase.length) {
        const timer = setTimeout(() => {
          setTypedText(currentPhrase.slice(0, typedText.length + 1));
        }, TYPING_SPEED);
        return () => clearTimeout(timer);
      } else {
        setIsPaused(true);
      }
    } else {
      if (typedText.length > 0) {
        const timer = setTimeout(() => {
          setTypedText(typedText.slice(0, -1));
        }, DELETING_SPEED);
        return () => clearTimeout(timer);
      } else {
        setIsDeleting(false);
        const nextIndex = (phraseIndex + 1) % PHRASES.length;
        setPhraseIndex(nextIndex);

        const pauseTimer = setTimeout(() => {
          // start typing next phrase after pause
        }, PAUSE_DURATION);
        return () => clearTimeout(pauseTimer);
      }
    }
  }, [typedText, isDeleting, isPaused, phraseIndex]);

  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 20px',
        gap: '16px',
      }}
    >
      {/* Decorative output comment */}
      <span
        style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: '11px',
          color: '#6a9955',
          letterSpacing: '1px',
          textTransform: 'uppercase',
        }}
      >
        {'// status: initialized'}
      </span>

      {/* Name */}
      <h1
        style={{
          fontSize: 'clamp(32px, 6vw, 54px)',
          fontWeight: 800,
          letterSpacing: '-1.5px',
          margin: 0,
          fontFamily: "'Inter', sans-serif",
          background:
            'linear-gradient(135deg, #4e9af1 0%, #00d4aa 50%, #a855f7 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradientSweep 6s ease-in-out infinite',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        THUFAIL AHAMED
      </h1>

      {/* Subtitle */}
      <p
        style={{
          color: '#e4e4e7',
          fontSize: 'clamp(14px, 2.5vw, 17px)',
          margin: 0,
          fontWeight: 300,
          fontFamily: "'Inter', sans-serif",
          letterSpacing: '-0.2px',
        }}
      >
        AI Engineer <span style={{ color: '#4e9af1' }}>•</span> Full-Stack Developer <span style={{ color: '#00d4aa' }}>•</span> Researcher
      </p>

      {/* Subtitle separator */}
      <div
        style={{
          width: '30px',
          height: '1px',
          background: 'rgba(255, 255, 255, 0.1)',
          margin: '0 auto',
        }}
      />

      {/* Typing effect */}
      <div
        style={{
          minHeight: '1.6em',
          fontSize: 'clamp(13px, 2vw, 15px)',
          color: '#a0a0ab',
          fontWeight: 400,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <span>{typedText}</span>
        <span
          style={{
            display: 'inline-block',
            width: '2px',
            height: '1.1em',
            backgroundColor: '#00d4aa',
            marginLeft: '4px',
            verticalAlign: 'text-bottom',
            animation: 'blink 1s step-end infinite',
          }}
        />
        <style>{`
          @keyframes blink {
            50% { opacity: 0; }
          }
        `}</style>
      </div>

      {/* Gradient line divider */}
      <div className="gradient-line" style={{ width: '100%', maxWidth: '300px', margin: '8px 0 16px', opacity: 0.3 }} />

      {/* Contact badges */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          marginTop: '8px',
        }}
      >
        {contactLinks.map((link, i) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={badgeVariants}
              className="box-corner-sm"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                border: '1px solid rgba(255,255,255,0.06)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                color: '#a0a0ab',
                textDecoration: 'none',
                fontSize: '12px',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 400,
                transition: 'all 0.2s ease',
              }}
              whileHover={{
                borderColor: '#4e9af1',
                color: '#ffffff',
                backgroundColor: 'rgba(78,154,241,0.08)',
                boxShadow: '0 0 12px rgba(78,154,241,0.2)',
              }}
            >
              <Icon size={12} />
              {link.label}
            </motion.a>
          );
        })}
      </div>
    </header>
  );
}
