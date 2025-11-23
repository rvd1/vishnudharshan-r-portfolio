import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    <div>
                        <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's Connect</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <a href="mailto:r.vishnudharshan@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)' }}>
                                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-primary)', borderRadius: '50%' }}>
                                    <Mail size={20} color="var(--accent)" />
                                </div>
                                r.vishnudharshan@gmail.com
                            </a>

                            <a href="tel:+919488990450" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)' }}>
                                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-primary)', borderRadius: '50%' }}>
                                    <Phone size={20} color="var(--accent)" />
                                </div>
                                +91 9488990450
                            </a>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-primary)' }}>
                                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-primary)', borderRadius: '50%' }}>
                                    <MapPin size={20} color="var(--accent)" />
                                </div>
                                Tamil Nadu, India
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem' }}>
                            <a href="https://linkedin.com/in/vishnu-dharshan-r" target="_blank" rel="noopener noreferrer"
                                className="btn btn-primary" style={{ width: 'fit-content' }}>
                                <Linkedin size={20} /> LinkedIn
                            </a>
                            <a href="https://github.com/rvd1" target="_blank" rel="noopener noreferrer"
                                className="btn btn-outline" style={{ width: 'fit-content' }}>
                                <Github size={20} /> GitHub
                            </a>
                        </div>
                    </div>

                    <form style={{
                        backgroundColor: 'var(--bg-primary)',
                        padding: '2rem',
                        borderRadius: '1rem',
                        border: '1px solid var(--border)'
                    }} action="https://formsubmit.co/r.vishnudharshan@gmail.com" method="POST">
                        <input type="hidden" name="_captcha" value="false" />
                        <input type="hidden" name="_next" value={window.location.href} />
                        <input type="hidden" name="_subject" value="New submission from Portfolio!" />

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Name</label>
                            <input type="text" name="name" required style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border)',
                                borderRadius: '0.5rem',
                                color: 'white'
                            }} placeholder="Your Name" />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
                            <input type="email" name="email" required style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border)',
                                borderRadius: '0.5rem',
                                color: 'white'
                            }} placeholder="your@email.com" />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Message</label>
                            <textarea name="message" required rows="5" style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border)',
                                borderRadius: '0.5rem',
                                color: 'white',
                                fontFamily: 'inherit'
                            }} placeholder="Your message..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
