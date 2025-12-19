"use client";

import { useState, use } from "react";
import Link from "next/link";
import PaymentModal from "@/components/PaymentModal";

export default function CourseDetail({ params }) {
    const { slug } = use(params);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const courses = [
        {
            id: 1,
            title: "Advanced Algorithms",
            description: "Master complex algorithms and data structures for competitive programming.",
            level: "Advanced",
            duration: "8 Weeks",
            price: "₹6999",
            slug: "advanced-algorithms",
            syllabus: [
                "Graph Theory & Algorithms",
                "Dynamic Programming",
                "Advanced Data Structures",
                "Network Flow",
                "String Algorithms"
            ]
        },
        {
            id: 2,
            title: "Full Stack Development",
            description: "Build modern web applications with Next.js, Node.js, and PostgreSQL.",
            level: "Intermediate",
            duration: "12 Weeks",
            price: "₹6999",
            slug: "full-stack-development",
            syllabus: [
                "React & Next.js Fundamentals",
                "Server-Side Rendering",
                "API Routes & Backend Logic",
                "Database Design with PostgreSQL",
                "Authentication & Security"
            ]
        },
        {
            id: 3,
            title: "Machine Learning Basics",
            description: "Introduction to ML concepts, neural networks, and Python libraries.",
            level: "Beginner",
            duration: "10 Weeks",
            price: "₹6999",
            slug: "machine-learning-basics",
            syllabus: [
                "Python for Data Science",
                "Supervised Learning",
                "Unsupervised Learning",
                "Neural Networks Intro",
                "Model Evaluation"
            ]
        },
        {
            id: 4,
            title: "System Design",
            description: "Learn how to design scalable and distributed systems.",
            level: "Advanced",
            duration: "6 Weeks",
            price: "₹6999",
            slug: "system-design",
            syllabus: [
                "Scalability Basics",
                "Load Balancing",
                "Caching Strategies",
                "Database Sharding",
                "System Design Interviews"
            ]
        },
        {
            id: 5,
            title: "Cybersecurity Fundamentals",
            description: "Understand the basics of network security, cryptography, and ethical hacking.",
            level: "Beginner",
            duration: "8 Weeks",
            price: "₹6999",
            slug: "cybersecurity-fundamentals",
            syllabus: [
                "Network Security Basics",
                "Cryptography",
                "Web Application Security",
                "Ethical Hacking Intro",
                "Security Best Practices"
            ]
        },
        {
            id: 6,
            title: "Cloud Computing with AWS",
            description: "Deploy and manage applications on Amazon Web Services.",
            level: "Intermediate",
            duration: "10 Weeks",
            price: "₹6999",
            slug: "cloud-computing-aws",
            syllabus: [
                "AWS Core Services",
                "EC2 & S3",
                "Serverless Computing (Lambda)",
                "VPC & Networking",
                "Deployment Strategies"
            ]
        }
    ];

    const course = courses.find(c => c.slug === slug);

    if (!course) {
        return (
            <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
                <h1>Course Not Found</h1>
                <Link href="/courses" className="btn btn-primary" style={{ marginTop: '20px' }}>
                    Back to Courses
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '80px 20px' }}>
            <Link href="/courses" style={{ color: '#a1a1aa', marginBottom: '24px', display: 'inline-block' }}>
                &larr; Back to Courses
            </Link>

            <div className="course-detail-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', alignItems: 'start' }}>
                <div>
                    <span style={{ color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {course.level} • {course.duration}
                    </span>
                    <h1 style={{ marginTop: '16px', marginBottom: '24px' }}>{course.title}</h1>
                    <p style={{ fontSize: '1.1rem', color: '#d4d4d8', marginBottom: '40px' }}>
                        {course.description}
                    </p>

                    <h2 style={{ marginBottom: '24px' }}>Syllabus</h2>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {course.syllabus.map((item, index) => (
                            <li key={index} style={{
                                padding: '16px',
                                borderBottom: '1px solid var(--card-border)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px'
                            }}>
                                <span style={{
                                    width: '32px',
                                    height: '32px',
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    color: 'var(--primary)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: '600',
                                    fontSize: '0.9rem'
                                }}>
                                    {index + 1}
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-card" style={{ position: 'sticky', top: '100px' }}>
                    <h3 style={{ marginBottom: '8px' }}>Enroll Today</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '24px' }}>
                        {course.price}
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn btn-primary"
                        style={{ width: '100%', marginBottom: '16px' }}
                    >
                        Enroll Now
                    </button>
                    <p style={{ fontSize: '0.9rem', textAlign: 'center', color: '#71717a' }}>
                        30-day money-back guarantee
                    </p>
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 768px) {
                    .course-detail-grid {
                        gridTemplateColumns: 1fr !important;
                    }
                    .glass-card {
                        position: static !important;
                        margin-top: 40px;
                    }
                }
            `}</style>

            <PaymentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                courseTitle={course.title}
                price={course.price}
            />
        </div>
    );
}
