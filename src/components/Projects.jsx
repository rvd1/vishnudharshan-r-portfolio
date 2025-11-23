import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">Projects</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div className="project-card" style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderRadius: '1rem',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        transition: 'transform 0.3s ease'
                    }}>
                        <div style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Gen Fusion App</h3>
                                <span style={{
                                    fontSize: '0.8rem',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '1rem',
                                    backgroundColor: 'rgba(66, 133, 244, 0.1)',
                                    color: 'var(--accent)'
                                }}>
                                    July - Oct 2025
                                </span>
                            </div>

                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                                A cross-generational social platform that connects elders (60+) with youth (below 40) to share wisdom, experiences, and knowledge.
                            </p>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Key Features:</h4>
                                <ul style={{ listStyle: 'disc', paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    <li>Designed responsive UI using React and Bootstrap</li>
                                    <li>Built backend APIs with Node.js and Express to handle user data</li>
                                    <li>Used MongoDB for database operations</li>
                                </ul>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                                {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'].map((tag) => (
                                    <span key={tag} style={{
                                        fontSize: '0.8rem',
                                        color: 'var(--text-secondary)',
                                        backgroundColor: 'var(--bg-secondary)',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '0.25rem'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="#" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                    <Github size={16} /> Code
                                </a>
                                <a href="#" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                    <ExternalLink size={16} /> Demo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Placeholder for more projects */}
                    <div className="project-card" style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderRadius: '1rem',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '300px'
                    }}>
                        <p style={{ color: 'var(--text-secondary)' }}>More projects coming soon...</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
