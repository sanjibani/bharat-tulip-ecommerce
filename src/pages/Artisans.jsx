import React from 'react';

export default function Artisans() {
    return (
        <div className="container section">
            <h1 className="font-serif" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Meet the Artisans</h1>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.1rem', marginBottom: '3rem' }}>
                Discover the masters behind the craft. Every stitch, carve, and mold tells a story of heritage spanning generations.
            </p>

            <div className="grid grid-cols-3">
                {/* Artisan 1 */}
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                    <img src="/images/artisans/ramesh.jpg" alt="Ramesh Kumar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Ramesh Kumar</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Master Weaver • Varanasi</p>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>4th generation weaver specializing in Banarasi silk. His work preserves ancient techniques passed down for centuries.</p>
                    </div>
                </div>

                {/* Artisan 2 */}
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                    <img src="/images/artisans/savitri.jpg" alt="Savitri Devi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Savitri Devi</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Potter • West Bengal</p>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>Her terracotta creations are inspired by the local folklore of rural Bengal, shaped entirely by hand without a modern wheel.</p>
                    </div>
                </div>

                {/* Artisan 3 */}
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                    <img src="/images/artisans/collective.jpg" alt="The Artisan Collective" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>The Artisan Collective</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Wood Carvers • Saharanpur</p>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>A cooperative of 15 families working together to produce intricate woodwork, ensuring fair wages and sustainable sourcing.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
