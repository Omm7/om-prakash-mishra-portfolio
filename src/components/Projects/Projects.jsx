import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiX, FiPlay, FiCode } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'fullstack',
      description: 'Full-featured online shopping platform with payment integration',
      longDescription: 'A comprehensive e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, payment processing with Stripe, order tracking, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      size: 'large'
    },
    {
      id: 2,
      title: 'AI Task Manager',
      category: 'frontend',
      description: 'Smart task management with AI-powered suggestions',
      longDescription: 'An intelligent task management application that uses AI to prioritize tasks, suggest optimal scheduling, and provide productivity insights. Built with React and integrated with OpenAI API.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800',
      tags: ['React', 'AI/ML', 'TypeScript'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      size: 'medium'
    },
    {
      id: 3,
      title: 'Real-Time Chat App',
      category: 'fullstack',
      description: 'WebSocket-based messaging platform',
      longDescription: 'A real-time messaging application supporting group chats, file sharing, and video calls. Built with React, Socket.io, and WebRTC for peer-to-peer communication.',
      image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800',
      tags: ['React', 'Socket.io', 'WebRTC'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      size: 'medium'
    },
    {
      id: 4,
      title: 'Portfolio CMS',
      category: 'fullstack',
      description: 'Content management system for creatives',
      longDescription: 'A headless CMS specifically designed for portfolio websites. Features drag-and-drop content builder, media management, and API for easy integration.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      tags: ['Next.js', 'GraphQL', 'PostgreSQL'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      size: 'small'
    },
    {
      id: 5,
      title: 'Weather Dashboard',
      category: 'frontend',
      description: 'Beautiful weather forecasting interface',
      longDescription: 'An elegant weather application with detailed forecasts, interactive maps, and location-based recommendations. Integrates with multiple weather APIs for accurate data.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800',
      tags: ['React', 'Weather API', 'Maps'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      size: 'small'
    },
    {
      id: 6,
      title: 'Analytics Platform',
      category: 'fullstack',
      description: 'Data visualization and analytics dashboard',
      longDescription: 'A powerful analytics platform with real-time data visualization, custom report generation, and predictive analytics. Built for businesses to track and analyze their metrics.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      tags: ['React', 'D3.js', 'Python'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      size: 'small'
    },
  ];

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Full-Stack', value: 'fullstack' },
    { label: 'Frontend', value: 'frontend' },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <>
      <section id="projects" className="projects-section" ref={sectionRef}>
        <div className="projects-container">
          {/* Section Header */}
          <motion.div
            className="projects-header"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">My Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-description">
              A showcase of my recent work and side projects
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            className="projects-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {filters.map((filterItem) => (
              <button
                key={filterItem.value}
                className={`filter-btn ${filter === filterItem.value ? 'active' : ''}`}
                onClick={() => setFilter(filterItem.value)}
              >
                {filterItem.label}
              </button>
            ))}
          </motion.div>

          {/* Projects Bento Grid */}
          <motion.div
            className="projects-grid"
            layout
          >
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className={`project-card project-${project.size}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <button className="view-details-btn">
                        <FiPlay /> View Details
                      </button>
                    </div>
                  </div>
                  <div className="project-content">
                    <div className="project-tags">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="project-tag">{tag}</span>
                      ))}
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-links">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiGithub /> Code
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiExternalLink /> Live
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// Project Modal Component
const ProjectModal = ({ project, onClose }) => {
  return (
    <>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="project-modal"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        <button className="modal-close" onClick={onClose}>
          <FiX />
        </button>
        
        <div className="modal-image">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title">{project.title}</h2>
            <div className="modal-tags">
              {project.tags.map((tag, i) => (
                <span key={i} className="modal-tag">{tag}</span>
              ))}
            </div>
          </div>

          <p className="modal-description">{project.longDescription}</p>

          <div className="modal-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn modal-btn-secondary"
            >
              <FiGithub /> View Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn modal-btn-primary"
            >
              <FiExternalLink /> Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Projects;
