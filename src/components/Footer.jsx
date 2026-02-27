import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            backgroundColor: 'var(--surface-alt)',
            borderTop: '1px solid var(--border)',
            paddingTop: '4rem'
        }}>
            <div className="container">

                {/* Newsletter Section */}
                <div style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto 4rem auto' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'var(--primary)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem auto',
                        color: 'white'
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                    </div>
                    <h2 className="font-serif" style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Join the Movement</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                        Stay updated on new artisan collections, stories from the heart of India, and exclusive offers.
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--surface)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                        <input type="email" placeholder="Enter your email address" style={{ flex: 1, border: 'none', outline: 'none', padding: '0.5rem', fontSize: '0.9rem' }} />
                        <button className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Subscribe</button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex-between" style={{
                    borderTop: '1px solid var(--border)',
                    padding: '2rem 0',
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem'
                }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L9 8L3 11L9 14L12 20L15 14L21 11L15 8L12 2Z" />
                            <circle cx="12" cy="11" r="3" fill="var(--surface)" />
                        </svg>
                        <span style={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
                            BHARAT<span style={{ fontWeight: 400 }}>TULIP</span>
                        </span>
                    </div>

                    <div>
                        &copy; 2026 Bharat Tulip Initiative. All rights reserved.
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="#" style={{ color: 'var(--text-light)' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
                        <a href="#" style={{ color: 'var(--text-light)' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
