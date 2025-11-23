import React, { useEffect, useRef } from 'react';

const Background = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            overflow: 'hidden',
            background: '#0a0a0a',
        }}>
            {/* Gradient Orb 1 */}
            <div className="orb orb-1"></div>
            {/* Gradient Orb 2 */}
            <div className="orb orb-2"></div>
            {/* Gradient Orb 3 */}
            <div className="orb orb-3"></div>

            {/* Grid Pattern Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                backgroundSize: '50px 50px',
                maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
                pointerEvents: 'none',
            }}></div>

            {/* Noise Texture */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.04,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                pointerEvents: 'none',
            }}></div>
        </div>
    );
};

export default Background;
