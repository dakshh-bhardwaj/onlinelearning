"use client";

import { useState } from "react";
import Image from "next/image";

export default function PaymentModal({ isOpen, onClose, courseTitle, price, level, duration }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [isEmailSubmitted, setIsEmailSubmitted] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        if (email.trim() && name.trim()) {
            setIsEmailSubmitted(true);
        }
    };

    const handleClose = () => {
        setIsEmailSubmitted(false);
        setIsSuccess(false);
        setEmail("");
        setName("");
        onClose();
    };

    const submitPayment = async () => {
        setIsLoading(true);
        try {
            await fetch('/api/enroll', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, courseTitle, price, duration, level })
            });
            setIsSuccess(true);
        } catch (error) {
            console.error(error);
            alert("An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    const handlePrint = () => {
        const printWindow = window.open('', '', 'height=800,width=800');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Receipt - ${courseTitle}</title>
                    <style>
                        body { background-color: #f4f4f5; margin: 0; padding: 40px; font-family: Arial, sans-serif; }
                        .receipt-card { background-color: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
                        h1 { color: #4F46E5; margin-top: 0; font-size: 28px; border-bottom: none; }
                        p { font-size: 16px; line-height: 1.5; color: #3f3f46; margin-top: 0; }
                        hr { border: none; border-top: 1px solid #e4e4e7; margin: 24px 0; }
                        h3 { color: #18181b; margin-bottom: 16px; font-size: 18px; }
                        table { width: 100%; border-collapse: collapse; }
                        td { padding: 10px 0; }
                        .label { color: #71717a; font-weight: bold; width: 40%; }
                        .val { color: #18181b; }
                        .price-val { color: #10b981; font-weight: bold; }
                        @media print {
                            body { background-color: #ffffff; padding: 0; }
                            .receipt-card { box-shadow: none; padding: 0; max-width: 100%; }
                        }
                    </style>
                </head>
                <body>
                    <div class="receipt-card">
                        <h1>Enrollment Pending...</h1>
                        <p>Hi ${name || 'there'},</p>
                        <p>We have received your enrollment request and payment screenshot for <strong>${courseTitle}</strong>.</p>
                        <hr />
                        <h3>Request Details:</h3>
                        <table>
                            <tr><td class="label">Course:</td><td class="val">${courseTitle}</td></tr>
                            <tr><td class="label">Level:</td><td class="val">${level || 'Standard'}</td></tr>
                            <tr><td class="label">Duration:</td><td class="val">${duration || 'Standard'}</td></tr>
                            <tr><td class="label">Amount Paid:</td><td class="price-val">${price}</td></tr>
                            <tr><td class="label">Request Date:</td><td class="val">${new Date().toLocaleString()}</td></tr>
                        </table>
                        <hr />
                        <p>You will soon receive your course materials and an official confirmation receipt at <strong>${email}</strong> once our team verifies your payment screenshot.</p>
                        <p>Best Regards,<br /><strong>The Skillshare Plus Team</strong></p>
                    </div>
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 500);
    };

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
        }} onClick={handleClose}>
            <div style={{
                backgroundColor: '#18181b',
                padding: '32px',
                borderRadius: '16px',
                maxWidth: '400px',
                width: '90%',
                border: '1px solid #27272a',
                position: 'relative'
            }} onClick={(e) => e.stopPropagation()}>
                
                {!isEmailSubmitted ? (
                    <form onSubmit={handleEmailSubmit}>
                        <h2 style={{ marginBottom: '8px', fontSize: '1.5rem', textAlign: 'center' }}>Enroll in {courseTitle}</h2>
                        <p style={{ marginBottom: '24px', color: '#a1a1aa', textAlign: 'center' }}>Enter your email to proceed to payment.</p>

                        <div style={{ 
                            background: 'rgba(99, 102, 241, 0.05)', 
                            border: '1px solid #3f3f46', 
                            padding: '16px', 
                            borderRadius: '8px', 
                            marginBottom: '24px' 
                        }}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: 'var(--primary)' }}>Course Details</h3>
                            <p style={{ fontSize: '0.9rem', marginBottom: '4px', color: '#e4e4e7' }}><strong>Course:</strong> {courseTitle}</p>
                            <p style={{ fontSize: '0.9rem', marginBottom: '4px', color: '#e4e4e7' }}><strong>Duration:</strong> {duration}</p>
                            <p style={{ fontSize: '0.9rem', marginBottom: '4px', color: '#e4e4e7' }}><strong>Level:</strong> {level}</p>
                            <p style={{ fontSize: '0.9rem', color: '#e4e4e7' }}><strong>Price:</strong> {price}</p>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#e4e4e7' }}>Full Name *</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    border: '1px solid #3f3f46',
                                    backgroundColor: '#27272a',
                                    color: 'white',
                                    outline: 'none',
                                    fontSize: '1rem'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: '#e4e4e7' }}>Email Address *</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    border: '1px solid #3f3f46',
                                    backgroundColor: '#27272a',
                                    color: 'white',
                                    outline: 'none',
                                    fontSize: '1rem'
                                }}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '16px' }}>
                            Proceed to Payment
                        </button>
                        <button type="button" onClick={handleClose} className="btn btn-secondary" style={{ width: '100%' }}>
                            Cancel
                        </button>
                    </form>
                ) : isSuccess ? (
                    <div style={{ textAlign: 'left', padding: '16px' }}>
                        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                            <div style={{ width: '48px', height: '48px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '1.5rem' }}>
                                ✓
                            </div>
                            <h2 style={{ marginBottom: '8px', fontSize: '1.5rem', color: '#fff' }}>Provisional Receipt</h2>
                            <p style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>We've received your screenshot report.</p>
                        </div>
                        
                        <div id="printable-receipt" style={{ background: '#27272a', padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
                            <p style={{ marginBottom: '16px', color: '#e4e4e7' }}>Hi <strong>{name}</strong>,</p>
                            <p style={{ fontSize: '0.9rem', color: '#a1a1aa', marginBottom: '24px', lineHeight: '1.5' }}>
                                Your pending enrollment for <strong>{courseTitle}</strong> has been logged. Our admins will verify the payment screenshot from <strong>{email}</strong> shortly.
                            </p>
                            
                            <hr style={{ border: 'none', borderTop: '1px solid #3f3f46', margin: '16px 0' }} />
                            
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '8px 0', color: '#a1a1aa' }}>Student:</td>
                                        <td style={{ padding: '8px 0', color: '#fff', textAlign: 'right' }}>{name}</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '8px 0', color: '#a1a1aa' }}>Course:</td>
                                        <td style={{ padding: '8px 0', color: '#fff', textAlign: 'right' }}>{courseTitle}</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '8px 0', color: '#a1a1aa' }}>Amount:</td>
                                        <td style={{ padding: '8px 0', color: '#10b981', textAlign: 'right', fontWeight: 'bold' }}>{price}</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '8px 0', color: '#a1a1aa' }}>Date:</td>
                                        <td style={{ padding: '8px 0', color: '#fff', textAlign: 'right' }}>{new Date().toLocaleDateString()}</td>
                                    </tr>
                                </tbody>
                            </table>
                            
                        </div>

                        <div style={{ display: 'flex', gap: '16px' }}>
                            <button type="button" onClick={handlePrint} className="btn btn-secondary" style={{ flex: 1, padding: '12px' }}>
                                Print / Save PDF
                            </button>
                            <button type="button" onClick={handleClose} className="btn btn-primary" style={{ flex: 1, padding: '12px' }}>
                                Close
                            </button>
                        </div>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{ marginBottom: '8px', fontSize: '1.5rem' }}>Complete Payment</h2>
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

                        <p style={{ fontSize: '0.9rem', color: '#71717a', marginBottom: '12px' }}>
                            After payment, please send a screenshot to support@antigravity.com
                        </p>
                        <p style={{ fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '24px' }}>
                            Make sure to send it from: <strong>{email}</strong>
                        </p>

                        <button onClick={submitPayment} disabled={isLoading} className="btn btn-primary" style={{ width: '100%', marginBottom: '16px' }}>
                            {isLoading ? 'Submitting...' : 'I Have Sent The Screenshot'}
                        </button>
                        <button onClick={handleClose} disabled={isLoading} className="btn btn-secondary" style={{ width: '100%' }}>
                            Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
