"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{ borderBottom: '1px solid var(--card-border)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #a1a1aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Skillshare Plus
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <Link href="/courses" style={{ fontWeight: '500', color: '#a1a1aa' }}>Courses</Link>
                    <Link href="/about" style={{ fontWeight: '500', color: '#a1a1aa' }}>About</Link>
                    <Link href="/courses" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                        Start Learning
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer', display: 'none' }}
                >
                    {isOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    right: 0,
                    background: '#050505',
                    borderBottom: '1px solid var(--card-border)',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px'
                }}>
                    <Link href="/courses" onClick={() => setIsOpen(false)} style={{ fontWeight: '500', color: '#a1a1aa', padding: '10px' }}>Courses</Link>
                    <Link href="/about" onClick={() => setIsOpen(false)} style={{ fontWeight: '500', color: '#a1a1aa', padding: '10px' }}>About</Link>
                    <Link href="/courses" onClick={() => setIsOpen(false)} className="btn btn-primary" style={{ textAlign: 'center' }}>
                        Start Learning
                    </Link>
                </div>
            )}

            <style jsx>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
        </nav>
    );
}
