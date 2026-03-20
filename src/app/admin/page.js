"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminDashboard() {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEnrollments();
    }, []);

    const fetchEnrollments = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/enrollments");
            const data = await res.json();
            setEnrollments(data);
        } catch (error) {
            console.error("Error fetching enrollments", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, action) => {
        if (!confirm(`Are you sure you want to ${action} this enrollment?`)) return;

        try {
            const res = await fetch("/api/approve", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, action }),
            });
            const data = await res.json();

            if (data.success) {
                alert(`Success! Enrollment has been ${action}d.`);
                fetchEnrollments();
            } else {
                alert(`Error: ${data.error}`);
            }
        } catch (error) {
            alert("Approval failed: " + error.message);
        }
    };

    return (
        <div className="container" style={{ padding: '80px 20px' }}>
            <Link href="/courses" style={{ color: '#a1a1aa', marginBottom: '24px', display: 'inline-block' }}>
                &larr; Back to Platform
            </Link>

            <h1 style={{ marginBottom: '40px' }}>Admin Dashboard: Pending Enrollments</h1>

            {loading ? (
                <p>Loading enrollments...</p>
            ) : enrollments.length === 0 ? (
                <div style={{ padding: '40px', background: '#18181b', borderRadius: '12px', textAlign: 'center' }}>
                    <p style={{ color: '#a1a1aa' }}>No requested enrollments yet.</p>
                </div>
            ) : (
                <div className="admin-table-wrapper">
                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#18181b', borderRadius: '12px', overflow: 'hidden', minWidth: '700px' }}>
                    <thead style={{ background: '#27272a', textAlign: 'left' }}>
                        <tr>
                            <th style={{ padding: '16px', color: '#e4e4e7' }}>Date</th>
                            <th style={{ padding: '16px', color: '#e4e4e7' }}>Student</th>
                            <th style={{ padding: '16px', color: '#e4e4e7' }}>Course</th>
                            <th style={{ padding: '16px', color: '#e4e4e7' }}>Price</th>
                            <th style={{ padding: '16px', color: '#e4e4e7' }}>Status</th>
                            <th style={{ padding: '16px', color: '#e4e4e7' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {enrollments.map((env) => (
                            <tr key={env.id} style={{ borderBottom: '1px solid #27272a' }}>
                                <td style={{ padding: '16px', color: '#a1a1aa' }}>{new Date(env.createdAt).toLocaleDateString()}</td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ fontWeight: 'bold' }}>{env.name || 'Student'}</div>
                                    <div style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>{env.email}</div>
                                </td>
                                <td style={{ padding: '16px', color: '#a1a1aa' }}>{env.courseTitle} <br/> <small>{env.level} &bull; {env.duration}</small></td>
                                <td style={{ padding: '16px', color: '#10b981' }}>{env.price}</td>
                                <td style={{ padding: '16px' }}>
                                    <span style={{ 
                                        padding: '4px 12px', 
                                        borderRadius: '20px', 
                                        fontSize: '0.85rem',
                                        backgroundColor: env.status === 'pending' ? 'rgba(234, 179, 8, 0.2)' : 
                                                         env.status === 'approved' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                        color: env.status === 'pending' ? '#fde047' : 
                                               env.status === 'approved' ? '#6ee7b7' : '#fca5a5',
                                    }}>
                                        {env.status.toUpperCase()}
                                    </span>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    {env.status === 'pending' && (
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button 
                                                onClick={() => handleAction(env.id, 'approve')}
                                                style={{ padding: '8px 16px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                                Approve
                                            </button>
                                            <button 
                                                onClick={() => handleAction(env.id, 'reject')}
                                                style={{ padding: '8px 16px', background: '#3f3f46', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            )}
        </div>
    );
}
