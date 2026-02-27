import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User } from 'lucide-react';

export default function Navbar() {
    const location = useLocation();
    const isDashboard = location.pathname === '/dashboard';

    return (
        <header style={{
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            padding: '1rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        {/* Custom stylized flower icon based on mockup */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L9 8L3 11L9 14L12 20L15 14L21 11L15 8L12 2Z" />
                            <circle cx="12" cy="11" r="3" fill="var(--surface)" />
                        </svg>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.5px' }}>
                        <span style={{ color: 'var(--primary)' }}>BHARAT</span>
                        <span style={{ color: 'var(--text-main)', fontWeight: 400 }}>TULIP</span>
                        {isDashboard && <span style={{ color: 'var(--text-light)', fontWeight: 400, marginLeft: '0.2rem' }}>Seller Hub</span>}
                    </div>
                </Link>

                {/* Search Bar - Center */}
                <div style={{
                    flex: 1,
                    maxWidth: '500px',
                    margin: '0 2rem',
                    position: 'relative'
                }}>
                    <Search size={18} style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-light)'
                    }} />
                    <input
                        type="text"
                        placeholder={isDashboard ? "Search orders, products..." : "Search artisans, crafts..."}
                        className="input-base"
                        style={{
                            width: '100%',
                            paddingLeft: '2.5rem',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: 'var(--surface-alt)'
                        }}
                    />
                </div>

                {/* Right Nav Links & Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {!isDashboard ? (
                        <nav style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
                            <Link to="/" style={{ color: 'var(--text-main)', fontWeight: 500 }}>Home</Link>
                            <Link to="/catalog" style={{ color: 'var(--primary)', fontWeight: 500 }}>Collections</Link>
                            <Link to="/artisans" style={{ color: 'var(--text-muted)' }}>Artisans</Link>
                            <Link to="/about" style={{ color: 'var(--text-muted)' }}>About Us</Link>
                        </nav>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem', color: 'var(--primary)' }}>
                            {/* Notification & Help icons for dashboard */}
                            <button><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.63 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16Z" /></svg></button>
                            <button><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 19H11V17H13V19ZM15.07 11.25L14.17 12.17C13.45 12.9 13 13.5 13 15H11V14.5C11 13.4 11.45 12.4 12.17 11.67L13.41 10.41C13.78 10.05 14 9.55 14 9C14 7.9 13.1 7 12 7C10.9 7 10 7.9 10 9H8C8 6.79 9.79 5 12 5C14.21 5 16 6.79 16 9C16 9.88 15.64 10.68 15.07 11.25Z" /></svg></button>
                        </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {!isDashboard && (
                            <button style={{ position: 'relative', color: 'var(--text-main)' }}>
                                <ShoppingBag size={20} />
                                <span style={{
                                    position: 'absolute',
                                    top: '-5px',
                                    right: '-5px',
                                    background: 'var(--text-main)',
                                    color: 'white',
                                    fontSize: '0.65rem',
                                    width: '16px',
                                    height: '16px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold'
                                }}>2</span>
                            </button>
                        )}

                        {isDashboard ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop" alt="Seller" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Artisan Crafts</span>
                            </div>
                        ) : (
                            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--surface-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={18} color="var(--text-main)" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
