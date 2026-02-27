import React from 'react';
import { Home, Info, Heart, Shield } from 'lucide-react';

export default function About() {
    return (
        <div className="container section">
            <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
                <h1 className="font-serif" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>About Bharat Tulip</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                    Bridging the gap between India's finest artisans and the global market through a transparent, high-end digital initiative.
                </p>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '4rem', alignItems: 'center', marginBottom: '6rem' }}>
                <div style={{ flex: 1, borderRadius: 'var(--radius-lg)', overflow: 'hidden', minHeight: '400px', position: 'relative' }}>
                    <img src="/images/about_us.jpg" alt="Artisan weaving" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                </div>
                <div>
                    <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our Mission</h2>
                    <p style={{ fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                        The BHARAT TULIP Initiative was established to directly empower the traditional craftspeople of India. For too long, the brilliant creators of heritage textiles, jewelry, and home decor have been separated from consumers by layers of middlemen.
                    </p>
                    <p style={{ fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: 1.8 }}>
                        We provide a state-of-the-art D2C (Direct-to-Consumer) platform that not only showcases their work in a premium light but also provides them with a robust Inventory Management System (IMS) to run their own business effectively.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-4" style={{ textAlign: 'center', gap: '2rem' }}>
                <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <Heart size={32} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>100% Fair Trade</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ensuring the maximum possible revenue goes directly to the creator.</p>
                </div>
                <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <Shield size={32} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Authentic Heritage</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Every piece is verified for authenticity and traditional crafting methods.</p>
                </div>
                <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <Home size={32} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Local to Global</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Taking rural craftsmanship to an appreciative global audience.</p>
                </div>
                <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <Info size={32} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Transparent</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Clear pricing, ethical sourcing, and open artisan communication.</p>
                </div>
            </div>
        </div>
    );
}
