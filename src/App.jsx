import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Background from './components/Background';

function App() {
    return (
        <div className="app">
            <Background />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
            </main>
            <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                <p>&copy; {new Date().getFullYear()} Vishnu Dharshan R. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
