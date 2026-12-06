import React from 'react';
import { ExternalLink, Code } from 'lucide-react';
import '../styles/components.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: '200px', overflow: 'hidden' }}>
        <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
      </div>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px', color: '#fff' }}>{project.title}</h3>
          <p style={{ color: '#94A3B8', fontSize: '14px', lineHeight: '1.6', marginBottom: '16px' }}>{project.description}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
            {project.techStack?.map((tech, idx) => (
              <span key={idx} style={{ background: 'rgba(37, 99, 235, 0.1)', color: '#60A5FA', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '14px', fontWeight: '500' }}>
            <ExternalLink size={16} color="#2563EB" /> Live Demo
          </a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '14px', fontWeight: '500' }}>
            <Code size={16} color="#8B5CF6" /> Code
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;