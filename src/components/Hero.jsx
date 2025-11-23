import React, { useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
    useEffect(() => {
        const spline = document.querySelector('spline-viewer');
        if (spline) {
            const removeLogo = () => {
                const logo = spline.shadowRoot?.querySelector('#logo');
                if (logo) {
                    logo.remove();
                }
            };

            if (spline.shadowRoot) {
                removeLogo();
            }

            spline.addEventListener('load', removeLogo);

            return () => {
                spline.removeEventListener('load', removeLogo);
            };
        }
    }, []);

    return (
        <section id="home" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* 3D Background */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0
            }}>
                <spline-viewer url="https://prod.spline.design/vvzFVKbisr-O5BxO/scene.splinecode"></spline-viewer>
            </div>

            {/* Content Overlay */}
            <div className="container animate-slide-up" style={{
                position: 'relative',
                zIndex: 1,
                width: '100%'
            }}>
                <div style={{ maxWidth: '800px' }}>
                    <p style={{ color: '#ffffff', fontWeight: '600', marginBottom: '1rem', letterSpacing: '0.05em', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                        HI, I AM
                    </p>
                    <h1 style={{
                        fontSize: 'clamp(3rem, 8vw, 5rem)',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        color: '#ffffff',
                        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
                    }}>
                        Vishnu Dharshan R
                    </h1>
                    <h2 style={{
                        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                        color: '#ffffff',
                        marginBottom: '2rem',
                        fontWeight: '600',
                        textShadow: '0 4px 20px rgba(0,0,0,0.8)'
                    }}>
                        Google Student Ambassador & <br />
                        <span style={{ color: '#4285F4', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Full Stack Developer</span>
                    </h2>

                    <p style={{
                        maxWidth: '600px',
                        color: '#ffffff',
                        fontSize: '1.1rem',
                        marginBottom: '3rem',
                        textShadow: '0 2px 10px rgba(0,0,0,0.9)',
                        fontWeight: '500'
                    }}>
                        IT student with hands-on experience in MERN stack development.
                        Passionate about building scalable web applications and driving tech communities.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <a href="#projects" className="btn btn-primary" style={{ boxShadow: '0 4px 15px rgba(66, 133, 244, 0.4)' }}>
                            View Projects <ArrowRight size={20} />
                        </a>
                        <a href="#contact" className="btn btn-outline" style={{
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            backdropFilter: 'blur(10px)',
                            borderColor: 'rgba(255,255,255,0.3)',
                            color: '#ffffff'
                        }}>
                            Contact Me
                        </a>
                    </div>

                    <div style={{ marginTop: '4rem', display: 'flex', gap: '1.5rem' }}>
                        <a href="https://github.com/rvd1" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
                            <Github size={24} />
                        </a>
                        <a href="https://linkedin.com/in/vishnu-dharshan-r" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
                            <Linkedin size={24} />
                        </a>
                        <a href="mailto:r.vishnudharshan@gmail.com" style={{ color: '#ffffff', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
                            <Mail size={24} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
