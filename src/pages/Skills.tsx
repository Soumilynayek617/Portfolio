import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCompass, FiBarChart2, FiTerminal, FiUsers, FiCheckCircle } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import { skillCategories, coreToolkit } from '../data/portfolio';

const categoryIcons = [FiCompass, FiBarChart2, FiTerminal, FiUsers];

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleCategories =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter(c => c.name === selectedCategory);

  return (
    <div className="page-wrapper grid-bg">
      <div className="blob blob-blue" style={{ width: 520, height: 520, top: '8%', right: '-10%' }} />
      <div className="blob blob-violet" style={{ width: 420, height: 420, bottom: '12%', left: '-10%' }} />

      {/* Header */}
      <section className="section" style={{ paddingTop: 140, paddingBottom: 40 }}>
        <div className="container">
          <AnimatedSection>
            <div className="section-header" style={{ marginBottom: 40 }}>
              <span className="section-tag">Skills &amp; Expertise</span>
              <h2 className="section-title">
                Capabilities &amp; <span className="gradient-text">Toolkit</span>
              </h2>
              <p className="section-subtitle">
                Structured across product strategy, analytics, engineering software, and cross-functional leadership.
              </p>
            </div>
          </AnimatedSection>

          {/* Category Filter Pills */}
          <AnimatedSection delay={0.12}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {['All', ...skillCategories.map(c => c.name)].map(tab => {
                const isActive = selectedCategory === tab;
                return (
                  <motion.button
                    key={tab}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedCategory(tab)}
                    style={{
                      padding: '9px 20px',
                      borderRadius: 50,
                      fontFamily: 'Space Grotesk',
                      fontWeight: 600,
                      fontSize: '0.84rem',
                      cursor: 'none',
                      border: isActive ? '1px solid transparent' : '1px solid var(--glass-border)',
                      background: isActive
                        ? 'linear-gradient(135deg, #C05850, #E2AB7F)'
                        : 'var(--glass-bg)',
                      color: isActive ? '#252129' : 'var(--text-secondary)',
                      boxShadow: isActive ? '0 6px 24px rgba(192, 88, 80, 0.3)' : 'none',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {tab}
                  </motion.button>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Editorial Bento Matrix */}
      <section className="section" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 24,
            }}
          >
            {visibleCategories.map((cat) => {
              const catIndex = skillCategories.findIndex(c => c.name === cat.name);
              const Icon = categoryIcons[catIndex] ?? FiCompass;
              const indexLabel = `0${catIndex + 1}`;

              return (
                <AnimatedSection key={cat.name} delay={catIndex * 0.08}>
                  <motion.div
                    className="glass"
                    whileHover={{ y: -5, boxShadow: '0 28px 60px rgba(15, 12, 18, 0.55)' }}
                    style={{
                      padding: '32px 28px',
                      height: '100%',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 22,
                      borderColor: 'var(--glass-border)',
                      transition: 'border-color 0.3s ease',
                    }}
                  >
                    {/* Top Accent Line */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: `linear-gradient(90deg, ${cat.accentColor}, transparent)`,
                      }}
                    />

                    {/* Card Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div
                          style={{
                            width: 46,
                            height: 46,
                            borderRadius: 14,
                            background: `${cat.accentColor}1A`,
                            border: `1.5px solid ${cat.accentColor}44`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={20} color={cat.accentColor} />
                        </div>
                        <div>
                          <h3 style={{ fontFamily: 'Space Grotesk', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {cat.name}
                          </h3>
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                            {cat.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        style={{
                          fontFamily: 'Space Grotesk',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: cat.accentColor,
                          background: `${cat.accentColor}15`,
                          border: `1px solid ${cat.accentColor}33`,
                          borderRadius: 50,
                          padding: '4px 11px',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {indexLabel}
                      </span>
                    </div>

                    {/* Divider */}
                    <div style={{ height: 1, background: 'var(--glass-border)' }} />

                    {/* Skill Chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      {cat.items.map((skill, si) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: si * 0.04 }}
                          whileHover={{
                            scale: 1.05,
                            borderColor: cat.accentColor,
                            backgroundColor: `${cat.accentColor}18`,
                          }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 7,
                            padding: '8px 15px',
                            borderRadius: 10,
                            fontFamily: 'Space Grotesk',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            color: 'var(--text-primary)',
                            background: 'rgba(37, 33, 41, 0.55)',
                            border: '1px solid rgba(241, 236, 225, 0.1)',
                            transition: 'all 0.2s ease',
                            cursor: 'default',
                          }}
                        >
                          <FiCheckCircle size={13} color={cat.accentColor} style={{ flexShrink: 0 }} />
                          {skill}
                        </motion.span>
                      ))}
                    </div>

                    {/* Footer count */}
                    <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'Space Grotesk', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {cat.items.length} Core Competencies
                      </span>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Tools & Software Strip */}
      <section className="section" style={{ paddingTop: 20, paddingBottom: 120 }}>
        <div className="container">
          <AnimatedSection>
            <div
              className="glass"
              style={{
                padding: '40px 32px',
                background: 'linear-gradient(135deg, rgba(58, 53, 63, 0.72), rgba(80, 86, 104, 0.35))',
                borderColor: 'rgba(226, 171, 127, 0.22)',
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <span className="section-tag">Daily Stack</span>
                <h3 style={{ fontFamily: 'Space Grotesk', fontSize: '1.45rem', fontWeight: 700, marginTop: 10 }}>
                  Languages &amp; <span className="gradient-text">Software Ecosystem</span>
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
                {coreToolkit.map((tool, i) => (
                  <motion.div
                    key={tool}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    whileHover={{ y: -3, borderColor: '#E2AB7F' }}
                    style={{
                      padding: '10px 20px',
                      borderRadius: 50,
                      background: 'rgba(37, 33, 41, 0.75)',
                      border: '1px solid rgba(241, 236, 225, 0.14)',
                      fontFamily: 'Space Grotesk',
                      fontWeight: 600,
                      fontSize: '0.86rem',
                      color: '#F1ECE1',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: i % 2 === 0 ? '#C05850' : '#E2AB7F',
                      }}
                    />
                    {tool}
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Skills;
