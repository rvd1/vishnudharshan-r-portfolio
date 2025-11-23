import React from 'react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Web Development",
            skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "TailwindCSS"]
        },
        {
            title: "Backend & DB",
            skills: ["Node.js", "Express.js", "MongoDB", "SQL"]
        },
        {
            title: "Programming",
            skills: ["Java", "Python", "C#"]
        },
        {
            title: "Tools",
            skills: ["Git", "VS Code", "Canva", "Photoshop"]
        }
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="section-title">Skills</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {skillCategories.map((category, index) => (
                        <div key={index} style={{
                            padding: '2rem',
                            backgroundColor: 'var(--bg-secondary)',
                            borderRadius: '1rem',
                            border: '1px solid var(--border)'
                        }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>
                                {category.title}
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                {category.skills.map((skill) => (
                                    <span key={skill} style={{
                                        padding: '0.5rem 1rem',
                                        backgroundColor: 'var(--bg-primary)',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.9rem',
                                        color: 'var(--text-primary)',
                                        border: '1px solid var(--border)'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Certifications & Achievements</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                        {[
                            "Google Student Ambassador",
                            "Skillup - Foundation of AI",
                            "Intel OpenVINO Toolkit Certified",
                            "HP Life - Selling Online",
                            "Guinness World Records Participation"
                        ].map((cert, i) => (
                            <span key={i} style={{
                                padding: '0.75rem 1.5rem',
                                border: '1px solid var(--accent)',
                                borderRadius: '2rem',
                                color: 'var(--text-secondary)'
                            }}>
                                {cert}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
