"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{ borderBottom: '1px solid var(--card-border)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100, background: 'rgba(5,5,5,0.85)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
                <Link href="/" style={{ fontSize: '1.4rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #a1a1aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Skillshare Plus
                </Link>

                {/* Desktop Menu */}
                <div className="nav-desktop-menu">
                    <Link href="/courses" style={{ fontWeight: '500', color: '#a1a1aa' }}>Courses</Link>
                    <Link href="/about" style={{ fontWeight: '500', color: '#a1a1aa' }}>About</Link>
                    <Link href="/courses" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                        Start Learning
                    </Link>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    className="nav-mobile-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div style={{
                    background: '#050505',
                    borderBottom: '1px solid var(--card-border)',
                    padding: '16px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                }}>
                    <Link href="/courses" onClick={() => setIsOpen(false)} style={{ fontWeight: '500', color: '#a1a1aa', padding: '12px 8px', borderBottom: '1px solid #18181b', display: 'block' }}>Courses</Link>
                    <Link href="/about" onClick={() => setIsOpen(false)} style={{ fontWeight: '500', color: '#a1a1aa', padding: '12px 8px', borderBottom: '1px solid #18181b', display: 'block' }}>About</Link>
                    <Link href="/courses" onClick={() => setIsOpen(false)} className="btn btn-primary" style={{ textAlign: 'center', marginTop: '8px' }}>
                        Start Learning
                    </Link>
                </div>
            )}

            <style>{`
                .nav-desktop-menu {
                    display: flex;
                    gap: 32px;
                    align-items: center;
                }
                .nav-mobile-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 4px 8px;
                }
                @media (max-width: 768px) {
                    .nav-desktop-menu { display: none; }
                    .nav-mobile-btn { display: block; }
                }
            `}</style>
        </nav>
    );
}
