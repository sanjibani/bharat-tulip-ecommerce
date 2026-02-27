import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <div>
            {/* Hero Section */}
            {/* Custom Hero Section matching screenshot layout */}
            <section style={{
                height: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                backgroundImage: 'url("/images/hero.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                {/* Dark overlay for contrast */}
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.1)' }}></div>

                {/* Glassmorphism Card */}
                <div style={{
                    position: 'relative',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-md)',
                    padding: '3rem 4rem',
                    textAlign: 'center',
                    color: 'white',
                    maxWidth: '650px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                }}>
                    <h1 className="font-serif" style={{
                        fontSize: '3.5rem',
                        color: 'white',
                        lineHeight: 1.1,
                        marginBottom: '1rem',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        Empowering Artisans <br />Directly
                    </h1>
                    <p style={{
                        fontSize: '1rem',
                        marginBottom: '2rem',
                        opacity: 0.9,
                        fontWeight: 300,
                        maxWidth: '450px',
                        margin: '0 auto 2rem auto'
                    }}>
                        Discover authentic, handcrafted treasures from India's finest artisans. Every purchase directly supports a heritage craft.
                    </p>
                    <Link to="/catalog" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
                        Shop Now <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Shop by Craft Section */}
            <section className="section bg-surface-alt">
                <div className="container">
                    <div className="flex-between" style={{ marginBottom: '2rem' }}>
                        <h2 className="font-serif" style={{ fontSize: '2rem' }}>Shop by Craft</h2>
                        <Link to="/catalog" style={{ color: 'var(--primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.875rem' }}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-4">
                        {/* Card 1 */}
                        <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <img src="/images/craft1.jpg" alt="Textiles" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'var(--surface)', color: 'var(--primary)', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px' }}>
                                MOST POPULAR
                            </div>
                            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem' }}>
                                <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Textiles</h3>
                                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>Hand-woven silks, cottons & block prints</p>
                            </div>
                        </div>

                        <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <img src="/images/craft2.jpg" alt="Handicrafts" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: '#f97316', color: 'white', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px' }}>
                                NEW ARRIVALS
                            </div>
                            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem' }}>
                                <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Handicrafts</h3>
                                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>Traditional artifacts & wooden carvings</p>
                            </div>
                        </div>

                        <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <img src="/images/craft3.jpg" alt="Jewelry" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: '#eab308', color: 'white', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px' }}>
                                LIMITED EDITION
                            </div>
                            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem' }}>
                                <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Jewelry</h3>
                                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>Kundan, Meenakari & silver works</p>
                            </div>
                        </div>

                        <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <img src="/images/craft4.jpg" alt="Home Decor" style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#f5f5f5' }} />
                            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem' }}>
                                <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(255,255,255,0.8)' }}>Home Decor</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textShadow: '0 1px 3px rgba(255,255,255,0.8)' }}>Artistic living, pottery & rugs</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Artisan Spotlight */}
            <section className="container" style={{ padding: '6rem 2rem' }}>
                <div style={{ background: 'var(--surface)', borderRadius: '24px', overflow: 'hidden', display: 'flex', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>

                    {/* Image side */}
                    <div style={{ flex: 1, position: 'relative' }}>
                        <img src="/images/artisan_main.jpg" alt="Weaver" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: '2rem', left: '2rem' }}>
                            <h4 className="font-serif" style={{ color: 'white', fontSize: '2rem', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Ramesh Kumar</h4>
                            <p style={{ color: 'rgba(255,255,255,0.9)', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>Master Weaver, Varanasi</p>
                        </div>
                    </div>
                    {/* Right Content */}
                    <div style={{ flex: 1, padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <span style={{
                                background: 'rgba(30, 27, 75, 0.1)',
                                color: 'var(--primary)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '16px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                letterSpacing: '0.5px'
                            }}>
                                ARTISAN SPOTLIGHT
                            </span>
                            <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>• Banarasi Silk</span>
                        </div>

                        <h2 className="font-serif" style={{ fontSize: '2.5rem', lineHeight: 1.2, marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                            Weaving stories into silk for over 40 years.
                        </h2>

                        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                            Ramesh represents the 4th generation of weavers in his family. Each saree takes anywhere from 15 to 30 days to complete, preserving the ancient techniques of Banarasi silk weaving. By purchasing directly, you ensure 100% of the profit reaches his community.
                        </p>

                        {/* Stats Grid */}
                        <div style={{ display: 'flex', gap: '3rem', marginBottom: '3rem' }}>
                            <div>
                                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary)', margin: 0 }}>350+</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Products Sold</p>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary)', margin: 0 }}>₹12L</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Direct Earnings</p>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary)', margin: 0 }}>15</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Families Supported</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/catalog" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>View Collection</Link>
                            <Link to="/artisans" className="btn btn-outline" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>Read His Story</Link>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
