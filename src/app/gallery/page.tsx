'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

const galleryItems = [
  { id: 1, title: 'Create Apps Championship Dubai 2026', description: 'Technical Mentor at the global app development championship', category: 'events', color: '#a855f7' },
  { id: 2, title: 'Samsung R&D PRISM Program', description: 'Research internship on diffusion models', category: 'experience', color: '#4e9af1' },
  { id: 3, title: 'Microsoft Azure Certification', description: 'Azure Fundamentals certified — deployed production systems on Azure', category: 'certificates', color: '#00d4aa' },
  { id: 4, title: 'NeurIPS 2025 Competition', description: 'Top 10% in Open Polymer Prediction — University of Notre Dame', category: 'achievements', color: '#f5a623' },
  { id: 5, title: 'ESA Trojan Horse Hunt', description: 'Top 10% in Time Series Forecasting — European Space Agency', category: 'achievements', color: '#4e9af1' },
  { id: 6, title: 'VIT University', description: 'B.Tech Computer Science Engineering — CGPA 9.04', category: 'education', color: '#00d4aa' },
  { id: 7, title: 'UNDP AI Report Platform', description: 'AI-powered meeting analysis for UNDP Sri Lanka — 90% reduction in reporting time', category: 'projects', color: '#4e9af1' },
  { id: 8, title: 'Summit Management Platform', description: '200+ delegates, zero downtime — Ministry of Industry with Australian AID', category: 'projects', color: '#f5a623' },
  { id: 9, title: 'Grand X-Ray Slam', description: '5th Place — Detect 14 Thoracic Conditions from Chest X-Rays', category: 'achievements', color: '#ce9178' },
  { id: 10, title: 'Legal Practice Platform', description: '50+ lawyers actively using — 1000+ documents/month', category: 'projects', color: '#ce9178' },
  { id: 11, title: 'Kode Tech AI Agents', description: 'LLM agent systems with LangChain and MCP servers', category: 'experience', color: '#4e9af1' },
  { id: 12, title: 'LeetCode Journey', description: '250+ Problems Solved — Data Structures & Algorithms', category: 'achievements', color: '#f5a623' },
];

const categories = ['all', ...new Set(galleryItems.map((i) => i.category))];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);

  const filtered = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <div className="page-enter">
      <Breadcrumbs />

      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#6a9955', marginBottom: '6px' }}>
        {'// visual gallery — highlights & milestones'}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <span style={{ color: '#888', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}>In [13]:</span>
        <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0, fontFamily: "'Inter', sans-serif" }}>
          Gallery
        </h1>
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '4px 12px',
              fontSize: '11px',
              fontFamily: "'JetBrains Mono', monospace",
              background: activeCategory === cat ? 'rgba(78,154,241,0.1)' : 'transparent',
              border: `1px solid ${activeCategory === cat ? 'rgba(78,154,241,0.3)' : 'rgba(255,255,255,0.06)'}`,
              color: activeCategory === cat ? '#4e9af1' : '#777',
              cursor: 'pointer',
              borderRadius: '2px',
              transition: 'all 0.15s ease',
              textTransform: 'capitalize',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            onClick={() => setSelectedItem(item)}
            style={{
              background: `linear-gradient(135deg, ${item.color}08 0%, ${item.color}03 100%)`,
              border: `1px solid ${item.color}20`,
              borderLeft: `3px solid ${item.color}`,
              padding: '18px 20px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              position: 'relative',
              overflow: 'hidden',
              clipPath: 'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = `${item.color}50`;
              e.currentTarget.style.borderLeftColor = item.color;
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 8px 20px ${item.color}15`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = `${item.color}20`;
              e.currentTarget.style.borderLeftColor = item.color;
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Category badge */}
            <span style={{
              fontSize: '9px',
              fontFamily: "'JetBrains Mono', monospace",
              color: item.color,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}>
              {item.category}
            </span>

            <h3 style={{ color: '#e0e0e0', fontSize: '14px', fontWeight: 600, margin: '8px 0 6px', fontFamily: "'Inter', sans-serif" }}>
              {item.title}
            </h3>
            <p style={{ color: '#888', fontSize: '12px', lineHeight: 1.5, margin: 0, fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'rgba(14, 16, 24, 0.97)',
                border: `1px solid ${selectedItem.color}30`,
                borderLeft: `3px solid ${selectedItem.color}`,
                padding: '32px',
                maxWidth: '500px',
                width: '100%',
                clipPath: 'polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px)',
              }}
            >
              <div style={{ fontSize: '10px', fontFamily: "'JetBrains Mono', monospace", color: selectedItem.color, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                {selectedItem.category}
              </div>
              <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: 600, margin: '0 0 12px', fontFamily: "'Inter', sans-serif" }}>
                {selectedItem.title}
              </h2>
              <p style={{ color: '#a0a0ab', fontSize: '14px', lineHeight: 1.6, margin: '0 0 20px', fontFamily: "'Inter', sans-serif" }}>
                {selectedItem.description}
              </p>
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#888',
                  padding: '6px 16px',
                  fontSize: '11px',
                  fontFamily: "'JetBrains Mono', monospace",
                  cursor: 'pointer',
                }}
              >
                Close [Esc]
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
