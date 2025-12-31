import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { FiCode, FiAward, FiUsers, FiTrendingUp, FiMapPin, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Stats data
  const stats = [
    { icon: <FiCode />, value: 50, suffix: '+', label: 'Projects Completed' },
    { icon: <FiAward />, value: 5, suffix: '+', label: 'Years Experience' },
    { icon: <FiUsers />, value: 30, suffix: '+', label: 'Happy Clients' },
    { icon: <FiTrendingUp />, value: 98, suffix: '%', label: 'Success Rate' },
  ];

  // Timeline data
  const timeline = [
    {
      year: '2025',
      title: 'Senior Full-Stack Developer',
      description: 'Leading development of enterprise-scale applications with modern tech stacks',
      icon: <FiCode />,
      color: 'var(--accent-primary)'
    },
    {
      year: '2023',
      title: 'Full-Stack Developer',
      description: 'Built and deployed 20+ production applications using React, Node.js, and cloud services',
      icon: <FiTrendingUp />,
      color: 'var(--accent-secondary)'
    },
    {
      year: '2021',
      title: 'Frontend Developer',
      description: 'Specialized in creating responsive, accessible, and performant web applications',
      icon: <FiUsers />,
      color: 'var(--accent-tertiary)'
    },
    {
      year: '2020',
      title: 'Started Coding Journey',
      description: 'Began learning web development and fell in love with creating digital experiences',
      icon: <FiAward />,
      color: 'var(--accent-primary)'
    },
  ];

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="about-container">
        {/* Section Header */}
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Get To Know Me</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-description">
            Passionate developer crafting exceptional digital experiences
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="about-grid">
          {/* Profile Card */}
          <motion.div
            className="about-profile-card"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="profile-image-wrapper">
              <div className="profile-image-border"></div>
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=developer"
                alt="Profile"
                className="profile-image"
              />
              <div className="profile-status">
                <span className="status-dot"></span>
                <span className="status-text">Available for work</span>
              </div>
            </div>

            <div className="profile-info">
              <h3 className="profile-name">Your Name</h3>
              <p className="profile-title">Full-Stack Developer</p>

              <div className="profile-details">
                <div className="profile-detail">
                  <FiMapPin />
                  <span>San Francisco, CA</span>
                </div>
                <div className="profile-detail">
                  <FiMail />
                  <span>hello@example.com</span>
                </div>
              </div>

              <div className="profile-social">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FiGithub />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FiLinkedin />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            className="about-bio"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="bio-title">Hello! I'm a Developer</h3>
            <div className="bio-content">
              <p>
                I'm a passionate <strong>Full-Stack Developer</strong> with over 5 years of experience
                building modern web applications. I specialize in creating scalable, performant, and
                user-friendly solutions using cutting-edge technologies.
              </p>
              <p>
                My journey in tech started with a curiosity for how things work, and it's evolved into
                a career where I get to <strong>solve complex problems</strong> and bring ideas to life
                through code. I love working with <strong>React, Node.js, TypeScript</strong>, and modern
                cloud platforms.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open source,
                or sharing knowledge with the developer community. I believe in <strong>continuous learning</strong>
                and staying ahead of the curve in this ever-evolving field.
              </p>
            </div>

            <div className="bio-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">💡</span>
                <span>Problem Solver</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🚀</span>
                <span>Fast Learner</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🎯</span>
                <span>Detail Oriented</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🤝</span>
                <span>Team Player</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} delay={index * 0.1} isInView={isInView} />
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="about-timeline-section"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="timeline-title">My Journey</h3>
          <div className="timeline">
            {timeline.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} isInView={isInView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Animated stat card component
const StatCard = ({ stat, delay, isInView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = stat.value / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= stat.value) {
        setCount(stat.value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, stat.value]);

  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.05 }}
    >
      <div className="stat-icon">{stat.icon}</div>
      <div className="stat-value">
        {count}{stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </motion.div>
  );
};

// Timeline item component
const TimelineItem = ({ item, index, isInView }) => {
  return (
    <motion.div
      className="timeline-item"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div className="timeline-dot" style={{ background: item.color }}>
        {item.icon}
      </div>
      <div className="timeline-content">
        <span className="timeline-year">{item.year}</span>
        <h4 className="timeline-item-title">{item.title}</h4>
        <p className="timeline-description">{item.description}</p>
      </div>
    </motion.div>
  );
};

export default About;
