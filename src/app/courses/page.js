import Link from "next/link";

export default function Courses() {
    const courses = [
        {
            id: 1,
            title: "Advanced Algorithms",
            description: "Master complex algorithms and data structures for competitive programming.",
            level: "Advanced",
            duration: "8 Weeks",
            slug: "advanced-algorithms"
        },
        {
            id: 2,
            title: "Full Stack Development",
            description: "Build modern web applications with Next.js, Node.js, and PostgreSQL.",
            level: "Intermediate",
            duration: "12 Weeks",
            slug: "full-stack-development"
        },
        {
            id: 3,
            title: "Machine Learning Basics",
            description: "Introduction to ML concepts, neural networks, and Python libraries.",
            level: "Beginner",
            duration: "10 Weeks",
            slug: "machine-learning-basics"
        },
        {
            id: 4,
            title: "System Design",
            description: "Learn how to design scalable and distributed systems.",
            level: "Advanced",
            duration: "6 Weeks",
            slug: "system-design"
        },
        {
            id: 5,
            title: "Cybersecurity Fundamentals",
            description: "Understand the basics of network security, cryptography, and ethical hacking.",
            level: "Beginner",
            duration: "8 Weeks",
            slug: "cybersecurity-fundamentals"
        },
        {
            id: 6,
            title: "Cloud Computing with AWS",
            description: "Deploy and manage applications on Amazon Web Services.",
            level: "Intermediate",
            duration: "10 Weeks",
            slug: "cloud-computing-aws"
        }
    ];

    return (
        <div className="container" style={{ padding: '80px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ marginBottom: '16px' }}>Explore Our Courses</h1>
                <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                    From beginner to advanced, find the perfect course to elevate your career in technology.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {courses.map((course) => (
                    <Link href={`/courses/${course.slug}`} key={course.id} className="glass-card">
                        <div style={{ marginBottom: '16px' }}>
                            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)', fontWeight: '600' }}>{course.level}</span>
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>{course.title}</h3>
                        <p style={{ fontSize: '0.95rem', marginBottom: '24px' }}>{course.description}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', color: '#71717a' }}>
                            <span>{course.duration}</span>
                            <span>Enroll Now &rarr;</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
