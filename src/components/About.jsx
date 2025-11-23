import React from 'react';

const About = () => {
    return (
        <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>Summary</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                            I am an IT student with hands-on experience in MERN stack development and a strong foundation in web technologies.
                            I am eager to contribute to real-world projects, learn quickly, and adapt in fast-paced tech environments.
                        </p>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Currently pursuing my B.Sc. in Information Technology, I balance my academic studies with practical development work and community leadership as a Google Student Ambassador.
                        </p>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent)' }}>Education</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div className="education-item">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h4 style={{ fontWeight: '600' }}>Arulmigu Kalasalingam College Of Arts And Science</h4>
                                    <span style={{ color: 'var(--accent)' }}>2023 - 2026</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)' }}>B.Sc. Information Technology</p>
                            </div>

                            <div className="education-item">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h4 style={{ fontWeight: '600' }}>Thiyagaraja Higher Secondary School</h4>
                                    <span style={{ color: 'var(--text-secondary)' }}>2021 - 2022</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)' }}>12th Standard Computer Science Group</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
