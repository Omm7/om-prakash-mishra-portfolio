import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const experiences = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: '2023 - Present',
      type: 'Full-time',
      description: 'Leading development of enterprise web applications using React, Node.js, and cloud technologies. Mentoring junior developers and architecting scalable solutions.',
      achievements: [
        'Architected microservices platform serving 1M+ users',
        'Reduced deployment time by 60% with CI/CD optimization',
        'Led team of 5 developers in agile environment'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL']
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      location: 'Remote',
      period: '2021 - 2023',
      type: 'Full-time',
      description: 'Developed and maintained multiple client-facing web applications. Collaborated with cross-functional teams to deliver high-quality products.',
      achievements: [
        'Built 15+ responsive web applications',
        'Improved page load speed by 40% through optimization',
        'Implemented real-time features using WebSocket'
      ],
      technologies: ['React', 'Express', 'MongoDB', 'TypeScript']
    },
    {
      id: 3,
      title: 'Junior Web Developer',
      company: 'StartUp Studios',
      location: 'New York, NY',
      period: '2020 - 2021',
      type: 'Full-time',
      description: 'Contributed to front-end development of SaaS platform. Worked closely with designers to implement pixel-perfect interfaces.',
      achievements: [
        'Developed reusable component library',
        'Implemented responsive designs for mobile and tablet',
        'Participated in code reviews and pair programming'
      ],
      technologies: ['React', 'JavaScript', 'CSS', 'REST APIs']
    },
    {
      id: 4,
      title: 'Web Development Intern',
      company: 'Creative Agency',
      location: 'Boston, MA',
      period: '2019 - 2020',
      type: 'Internship',
      description: 'Assisted in building client websites and learned industry best practices. Gained experience in full development lifecycle.',
      achievements: [
        'Created landing pages for 10+ clients',
        'Learned version control and agile methodologies',
        'Contributed to open-source projects'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="experience-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="experience-header"
        >
          <span className="section-label">Career Path</span>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-description">
            My professional journey and key accomplishments
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="timeline"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="timeline-item"
            >
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                {index !== experiences.length - 1 && (
                  <div className="timeline-line"></div>
                )}
              </div>

              <div className="experience-card">
                <div className="experience-header-info">
                  <div className="experience-title-group">
                    <h3 className="experience-title">{exp.title}</h3>
                    <span className="experience-type">{exp.type}</span>
                  </div>
                  <div className="experience-company">
                    <FiBriefcase className="icon" />
                    {exp.company}
                  </div>
                </div>

                <div className="experience-meta">
                  <div className="meta-item">
                    <FiCalendar className="icon" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="meta-item">
                    <FiMapPin className="icon" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <p className="experience-description">{exp.description}</p>

                <div className="experience-achievements">
                  <h4 className="achievements-title">Key Achievements:</h4>
                  <ul className="achievements-list">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-technologies">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
