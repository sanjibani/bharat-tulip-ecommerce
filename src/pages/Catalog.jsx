import React from 'react';
import { Star, ChevronDown, ShoppingBag, Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockProducts } from '../data/mockData';

export default function Catalog() {

    return (
        <div style={{ background: 'var(--surface-alt)', minHeight: '100vh', paddingBottom: '4rem' }}>

            {/* Breadcrumb Header Area */}
            <div style={{ background: 'var(--surface)' }}>
                <div className="container" style={{ padding: '2rem 2rem 1rem 2rem' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                        Home / Collections / <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>Handcrafted Pottery</span>
                    </div>

                    <h1 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Handcrafted Pottery</h1>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.05rem', marginBottom: '2rem' }}>
                        Discover authentic clay works from master artisans across India. Each piece tells a story of heritage and skill.
                    </p>

                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: 'var(--text-main)',
                            fontSize: '0.875rem'
                        }}>
                            Sort by: <span style={{ fontWeight: 600 }}>Featured</span> <ChevronDown size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="container" style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>

                {/* Sidebar Filters */}
                <aside style={{ width: '240px', flexShrink: 0 }}>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '1rem' }}>Active Filters</h4>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <span style={{
                                background: 'rgba(30, 27, 75, 0.1)',
                                color: 'var(--primary)',
                                padding: '0.2rem 0.6rem',
                                borderRadius: '16px',
                                fontSize: '0.8rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.3rem'
                            }}>
                                Pottery <X size={12} style={{ cursor: 'pointer' }} />
                            </span>
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 600 }}>Craft Type</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" id="c1" style={{ width: 16, height: 16 }} />
                                <label htmlFor="c1" style={{ fontSize: '0.9rem', color: 'var(--text-light)', cursor: 'pointer' }}>Blue Pottery (Jaipur)</label>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" id="c2" defaultChecked style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
                                <label htmlFor="c2" style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500, cursor: 'pointer' }}>Terracotta</label>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" id="c3" style={{ width: 16, height: 16 }} />
                                <label htmlFor="c3" style={{ fontSize: '0.9rem', color: 'var(--text-light)', cursor: 'pointer' }}>Black Clay</label>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" id="c4" style={{ width: 16, height: 16 }} />
                                <label htmlFor="c4" style={{ fontSize: '0.9rem', color: 'var(--text-light)', cursor: 'pointer' }}>Glazed Ceramic</label>
                            </li>
                        </ul>
                        <div style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }}></div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 600 }}>Region</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {['Rajasthan', 'West Bengal', 'Uttar Pradesh', 'Gujarat'].map(region => (
                                <li key={region} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input type="checkbox" id={region} style={{ width: 16, height: 16 }} />
                                    <label htmlFor={region} style={{ fontSize: '0.9rem', color: 'var(--text-light)', cursor: 'pointer' }}>{region}</label>
                                </li>
                            ))}
                        </ul>
                        <div style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }}></div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 600 }}>Price Range</h4>
                        <div style={{ position: 'relative', height: 4, background: 'var(--border)', borderRadius: 2, marginBottom: '1rem', marginTop: '1.5rem' }}>
                            <div style={{ position: 'absolute', left: '20%', right: '0%', background: 'var(--primary)', height: '100%', borderRadius: 2 }}></div>
                            <div style={{ position: 'absolute', left: '20%', top: '50%', transform: 'translate(-50%, -50%)', width: 12, height: 12, borderRadius: '50%', background: 'var(--primary)', cursor: 'pointer' }}></div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                            <span>₹500</span><span>₹10,000+</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input type="text" placeholder="₹ Min" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }} />
                            <span style={{ color: 'var(--border)' }}>-</span>
                            <input type="text" placeholder="₹ Max" style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }} />
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div style={{ flex: 1 }}>
                    <div className="grid grid-cols-3">
                        {mockProducts.map((product) => (
                            <div key={product.id} style={{
                                background: 'var(--surface)',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'var(--transition)',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative'
                            }}>
                                {/* Heart Icon top right */}
                                <button style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 2,
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                                }}>
                                    <Heart size={16} color="var(--text-light)" />
                                </button>

                                <div style={{ height: '280px', position: 'relative', overflow: 'hidden' }}>
                                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

                                    {/* Stock Tag on Image bottom left */}
                                    {product.stock < 10 && (
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '1rem',
                                            left: '1rem',
                                            background: 'var(--status-tag-bg)',
                                            color: 'white',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '16px',
                                            fontSize: '0.75rem',
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.3rem'
                                        }}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                            Low Stock
                                        </div>
                                    )}
                                </div>

                                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                    <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.2rem 0', fontWeight: 600 }}>{product.name}</h3>
                                    <p style={{ color: 'var(--text-light)', fontSize: '0.8rem', marginBottom: '0.8rem' }}>
                                        By {product.artisan} <span style={{ padding: '0 0.2rem' }}>•</span> {product.region}
                                    </p>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '1.2rem', fontSize: '0.8rem' }}>
                                        <Star size={14} fill="#FBBF24" color="#FBBF24" />
                                        <span style={{ fontWeight: 700 }}>{product.rating}</span>
                                        <span style={{ color: 'var(--text-light)' }}>({product.reviews})</span>
                                    </div>

                                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>₹ {(product.price).toLocaleString()}</span>
                                        <button style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '8px',
                                            background: 'rgba(30, 27, 75, 0.1)',
                                            color: 'var(--primary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'var(--transition)'
                                        }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '4rem' }}>
                        <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', background: 'var(--surface)' }}><ChevronLeft size={16} /></button>
                        <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: 'var(--primary)', color: 'white', fontWeight: 600 }}>1</button>
                        <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}>2</button>
                        <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}>3</button>
                        <span style={{ color: 'var(--text-light)' }}>...</span>
                        <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', color: 'var(--text-main)' }}>12</button>
                        <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', background: 'var(--surface)' }}><ChevronRight size={16} /></button>
                    </div>

                </div>
            </div>
        </div>
    );
}
