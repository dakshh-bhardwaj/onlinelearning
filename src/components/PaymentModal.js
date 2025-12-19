"use client";

import Image from "next/image";

export default function PaymentModal({ isOpen, onClose, courseTitle, price }) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }} onClick={onClose}>
            <div style={{
                backgroundColor: '#18181b',
                padding: '32px',
                borderRadius: '16px',
                maxWidth: '400px',
                width: '90%',
                border: '1px solid #27272a',
                textAlign: 'center',
                position: 'relative'
            }} onClick={(e) => e.stopPropagation()}>

                <h2 style={{ marginBottom: '8px', fontSize: '1.5rem' }}>Enroll in {courseTitle}</h2>
                <p style={{ marginBottom: '24px', color: '#a1a1aa' }}>Scan the QR code to complete your payment of <strong>{price}</strong>.</p>

                <div style={{ background: 'white', padding: '16px', borderRadius: '12px', display: 'inline-block', marginBottom: '24px' }}>
                    <Image
                        src="/payment-qr.jpg"
                        alt="Payment QR Code"
                        width={200}
                        height={200}
                        style={{ display: 'block' }}
                    />
                </div>

                <p style={{ fontSize: '0.9rem', color: '#71717a', marginBottom: '24px' }}>
                    After payment, please send a screenshot to support@antigravity.com to activate your course.
                </p>

                <button onClick={onClose} className="btn btn-secondary" style={{ width: '100%' }}>
                    Close
                </button>
            </div>
        </div>
    );
}
