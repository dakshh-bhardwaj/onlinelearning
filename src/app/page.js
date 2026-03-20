import Link from "next/link";

export default function Home() {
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
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{ padding: 'clamp(60px, 12vw, 120px) 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container animate-fade-in">
          <h1 style={{ marginBottom: '24px', background: 'linear-gradient(to right, #fff, #a1a1aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Master Computer Science <br /> with AntiGravity.
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: '600px', margin: '0 auto 40px' }}>
            Premium courses designed for the modern developer. Elevate your skills with industry-standard curriculum.
          </p>
          <div className="hero-buttons" style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link href="/courses" className="btn btn-primary">
              Browse Courses
            </Link>
            <Link href="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>

        {/* Background Glow */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: -1, pointerEvents: 'none' }}></div>
      </section>

      {/* Featured Courses */}
      <section className="container" style={{ padding: '80px 20px' }}>
        <div className="section-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '40px' }}>
          <div>
            <h2 style={{ marginBottom: '8px' }}>Featured Courses</h2>
            <p style={{ margin: 0 }}>Hand-picked courses to get you started.</p>
          </div>
          <Link href="/courses" style={{ color: 'var(--primary)', fontWeight: '600' }}>View All &rarr;</Link>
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
      </section>
    </div>
  );
}
