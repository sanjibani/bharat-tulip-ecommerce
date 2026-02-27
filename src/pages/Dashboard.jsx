import React from 'react';
import { Package, LayoutDashboard, IndianRupee, Box, BarChart2, TrendingUp, AlertTriangle, TrendingDown, Search, Filter, SlidersHorizontal, LogOut, Download, Plus } from 'lucide-react';
import { mockDashboardProducts } from '../data/mockData';

export default function Dashboard() {

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--surface-alt)' }}>

            {/* Sidebar specific to Dashboard */}
            <aside style={{
                width: '260px',
                background: 'var(--surface)',
                borderRight: '1px solid var(--border)',
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Profile Card */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2.5rem' }}>
                    {/* Avatar */}
                    <div style={{
                        width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
                    }}>
                        <img src="/images/avatar.jpg" alt="Seller" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Ravi Kumar</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#10b981', fontSize: '0.75rem', fontWeight: 500 }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" /></svg>
                            Verified Seller
                        </div>
                    </div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500, borderRadius: 'var(--radius-sm)' }}>
                        <LayoutDashboard size={20} color="var(--primary)" /> Overview
                    </a>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.8rem 1rem', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500, borderRadius: 'var(--radius-sm)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Package size={20} color="var(--primary)" /> Orders</div>
                        <span style={{ background: 'rgba(30, 27, 75, 0.1)', color: 'var(--primary)', padding: '0.1rem 0.5rem', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 700 }}>12</span>
                    </a>
                    {/* Active State */}
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', background: 'rgba(30, 27, 75, 0.1)', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600, borderRadius: 'var(--radius-sm)' }}>
                        <Box size={20} color="var(--primary)" /> IMS (Inventory)
                    </a>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500, borderRadius: 'var(--radius-sm)' }}>
                        <IndianRupee size={20} color="var(--primary)" /> Payments
                    </a>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500, borderRadius: 'var(--radius-sm)' }}>
                        <BarChart2 size={20} color="var(--primary)" /> Reports
                    </a>
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1rem', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500 }}>
                        <LogOut size={20} color="var(--primary)" /> Sign Out
                    </a>
                </div>
            </aside>

            {/* Main Content Area */}
            <div style={{ flex: 1, padding: '2.5rem' }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', fontWeight: 600 }}>Inventory Management</h1>
                        <p style={{ color: 'var(--primary)', fontSize: '1rem', margin: 0 }}>Track stock levels, update pricing, and manage your artisan products.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-outline" style={{ background: 'var(--surface)', fontWeight: 600 }}><Download size={16} /> Export CSV</button>
                        <button className="btn btn-primary" style={{ fontWeight: 600, background: 'var(--primary)' }}><Plus size={16} /> Add New Product</button>
                    </div>
                </div>

                {/* KPI Cards exactly matching mockup colors/icons */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>

                    {/* Sales Card */}
                    <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <IndianRupee size={20} color="#3b82f6" />
                            </div>
                            <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.2rem 0.5rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                <TrendingUp size={12} /> +12%
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Total Sales</p>
                        <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 700 }}>₹1,24,500</h2>
                        {/* Faded background icon */}
                        <IndianRupee size={80} color="var(--border)" style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.3 }} />
                    </div>

                    {/* Orders Card */}
                    <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Package size={20} color="#a855f7" />
                            </div>
                            <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.2rem 0.5rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                <TrendingUp size={12} /> +2%
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Active Orders</p>
                        <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 700 }}>18</h2>
                        <Package size={80} color="var(--border)" style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.3 }} />
                    </div>

                    {/* Revenue Card */}
                    <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(249, 115, 22, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <BarChart2 size={20} color="#f97316" />
                            </div>
                            <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.2rem 0.5rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                <TrendingUp size={12} /> +12%
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Revenue Share</p>
                        <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 700 }}>₹18,675</h2>
                        <BarChart2 size={80} color="var(--border)" style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.3 }} />
                    </div>

                    {/* Alert Card */}
                    <div style={{ background: 'rgba(254, 242, 242, 0.5)', padding: '1.5rem', borderRadius: '16px', border: '2px solid #ef4444', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ width: 40, height: 40, borderRadius: '10px', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <AlertTriangle size={20} color="#ef4444" />
                            </div>
                            <span style={{ background: '#fee2e2', color: '#ef4444', padding: '0.2rem 0.5rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                <TrendingDown size={12} /> -1%
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-main)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Low Stock Alerts</p>
                        <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 700, color: '#ef4444' }}>5 SKUs</h2>
                        <AlertTriangle size={80} color="#fecaca" style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.5 }} />
                    </div>
                </div>

                {/* Data Table Area */}
                <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    {/* Table Toolbar */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ position: 'relative', width: '400px' }}>
                            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                            <input
                                type="text"
                                placeholder="Search by SKU or Product Name"
                                style={{ width: '100%', padding: '0.6rem 1rem 0.6rem 2.8rem', borderRadius: '8px', border: 'none', background: 'var(--surface-alt)', color: 'var(--primary)', fontWeight: 500 }}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-outline" style={{ background: 'var(--surface)' }}><Filter size={16} /> Filter</button>
                            <button className="btn btn-outline" style={{ background: 'var(--surface)' }}><SlidersHorizontal size={16} /> Sort</button>
                        </div>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', borderTop: '1px solid var(--border)', textAlign: 'left', color: 'var(--primary)' }}>
                                <th style={{ padding: '1rem', width: '40px' }}><input type="checkbox" style={{ width: 16, height: 16 }} /></th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>PRODUCT DETAILS</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>SKU ID</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>CATEGORY</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>STOCK STATUS</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>PRICE</th>
                                <th style={{ padding: '1rem', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px', textAlign: 'right' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockDashboardProducts.map((product) => (
                                <tr key={product.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}><input type="checkbox" style={{ width: 16, height: 16 }} /></td>
                                    <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>{product.name}</div>
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Added: {product.added}</div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--primary)', fontSize: '0.9rem' }}>{product.sku}</td>
                                    <td style={{ padding: '1rem', color: 'var(--primary)', fontSize: '0.9rem' }}>{product.category}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {product.status === 'Low Stock' ? (
                                            <span style={{ background: '#fee2e2', color: '#ef4444', padding: '0.3rem 0.6rem', borderRadius: '16px', fontSize: '0.75rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                                                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }}></div> {product.status} ({product.stockCount} left)
                                            </span>
                                        ) : (
                                            <span style={{ background: '#dcfce7', color: '#10b981', padding: '0.3rem 0.6rem', borderRadius: '16px', fontSize: '0.75rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                                                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }}></div> {product.status} ({product.stockCount})
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>₹{(product.price).toFixed(2)}</td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        {/* Ellipsis Action button */}
                                        <button style={{ color: 'var(--text-light)' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', color: 'var(--primary)' }}>
                        <div style={{ fontSize: '0.85rem' }}>Showing 1 to 5 of <span style={{ fontWeight: 600 }}>48</span> results</div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-outline" style={{ background: 'var(--surface)', fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>Previous</button>
                            <button className="btn btn-outline" style={{ background: 'var(--surface)', fontSize: '0.8rem', padding: '0.4rem 0.8rem', color: 'var(--text-main)', fontWeight: 600 }}>Next</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
