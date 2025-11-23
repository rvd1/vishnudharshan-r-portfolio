import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            title: "Google Student Ambassador",
            company: "Google",
            period: "Sep 2025 - Feb 2026",
            description: [
                "Spearheaded the campus-wide adoption of Gemini AI by developing and executing a comprehensive promotional strategy focused on student engagement and education.",
                "Organized and led 5 high-impact events, including webinars and interactive sessions, to introduce over 300 students to the capabilities and use cases of Gemini AI.",
                "Facilitated a major campus competition centered on Gemini AI, driving hands-on experience and generating significant interest among technical and non-technical student communities.",
                "Established and maintained a core liaison role between Google and the student body, ensuring effective communication of product updates and initiatives."
            ]
        },
        {
            title: "Internship - MERN Stack",
            company: "Codingrim Technology Solutions Pvt. Ltd",
            period: "May - June 2025",
            description: [
                "Exposed to various Project Management Tools activities, social media marketing platforms, and creative designs (Adobe Photoshop, Canva).",
                "Developed real-time web applications using HTML, CSS, JS, React, Node, MongoDB, Bootstrap, and TailwindCSS.",
                "Completed internship focusing on the MERN STACK from 26th May 2025 to 13th June 2025."
            ]
        }
    ];

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 className="section-title">Experience</h2>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {experiences.map((exp, index) => (
                        <div key={index} style={{
                            marginBottom: '3rem',
                            position: 'relative',
                            paddingLeft: '2rem',
                            borderLeft: '2px solid var(--border)'
                        }}>
                            <div style={{
                                position: 'absolute',
                                left: '-9px',
                                top: '0',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--accent)'
                            }}></div>

                            <div style={{ marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{exp.title}</h3>
                                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <Briefcase size={16} /> {exp.company}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <Calendar size={16} /> {exp.period}
                                    </span>
                                </div>
                            </div>

                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                {exp.description.map((item, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
