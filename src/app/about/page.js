export const metadata = {
    title: 'About Us | Skillshare Plus',
    description: 'Learn more about our mission to democratize premium tech education.',
};

export default function AboutPage() {
    return (
        <main>
            {/* Hero Section */}
            <section style={{ padding: 'clamp(60px, 12vw, 120px) 20px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '800px',
                    height: '800px',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)',
                    zIndex: -1,
                    pointerEvents: 'none'
                }}></div>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h1 style={{ 
                        fontSize: '4rem', 
                        fontWeight: '800', 
                        marginBottom: '24px',
                        background: 'linear-gradient(to right, #fff, #818cf8, #a855f7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        lineHeight: '1.2'
                    }}>
                        Redefining Tech Education
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: '#a1a1aa', lineHeight: '1.8', marginBottom: '40px' }}>
                        We believe that world-class education shouldn't be locked behind elite universities or exorbitant bootcamps. Our mission is to democratize learning for the builders of tomorrow.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section style={{ padding: '40px 20px', backgroundColor: '#09090b', borderTop: '1px solid #27272a', borderBottom: '1px solid #27272a' }}>
                <div className="container stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '40px', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)' }}>10k+</div>
                        <div style={{ color: '#a1a1aa', fontSize: '1rem', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '2px' }}>Students</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: '800', color: '#a855f7' }}>95%</div>
                        <div style={{ color: '#a1a1aa', fontSize: '1rem', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '2px' }}>Placement Rate</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: '800', color: '#10b981' }}>50+</div>
                        <div style={{ color: '#a1a1aa', fontSize: '1rem', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '2px' }}>Masterclasses</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', fontWeight: '800', color: '#f59e0b' }}>4.9</div>
                        <div style={{ color: '#a1a1aa', fontSize: '1rem', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '2px' }}>Average Rating</div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="container" style={{ padding: '100px 20px' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Our Core Values</h2>
                    <p style={{ color: '#a1a1aa', maxWidth: '600px', margin: '0 auto' }}>Building the foundation of modern technical education through innovation and accessibility.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                    <div className="glass-card" style={{ padding: '40px' }}>
                        <div style={{ width: '48px', height: '48px', background: 'rgba(99,102,241,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '1.5rem' }}>
                            🚀
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Excellence First</h3>
                        <p style={{ color: '#a1a1aa', lineHeight: '1.7' }}>
                            We don't compromise on curriculum quality. Every lesson is crafted by industry veterans who have solved scale problems at top tech companies.
                        </p>
                    </div>

                    <div className="glass-card" style={{ padding: '40px' }}>
                        <div style={{ width: '48px', height: '48px', background: 'rgba(168,85,247,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '1.5rem' }}>
                            🤝
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Community Driven</h3>
                        <p style={{ color: '#a1a1aa', lineHeight: '1.7' }}>
                            Learning is a multiplayer game. We foster an environment where students collaborate, review each other's code, and grow together.
                        </p>
                    </div>

                    <div className="glass-card" style={{ padding: '40px' }}>
                        <div style={{ width: '48px', height: '48px', background: 'rgba(16,185,129,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '1.5rem' }}>
                            ⚡
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Practical Application</h3>
                        <p style={{ color: '#a1a1aa', lineHeight: '1.7' }}>
                            Theory is important, but building is essential. We focus heavily on project-based learning so you graduate with a robust portfolio.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section style={{ padding: '100px 20px', backgroundColor: '#09090b', borderTop: '1px solid #27272a' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Meet the Team</h2>
                        <p style={{ color: '#a1a1aa', maxWidth: '600px', margin: '0 auto' }}>Passionate engineers and educators working tirelessly to bring you the best learning experience.</p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', justifyContent: 'center' }}>
                        {[
                            { name: 'Sarah Jenkins', role: 'Head of Curriculum', color: 'linear-gradient(135deg, #6366f1, #a855f7)' },
                            { name: 'David Chen', role: 'Lead Instructor', color: 'linear-gradient(135deg, #3b82f6, #2dd4bf)' },
                            { name: 'Elena Rodriguez', role: 'Community Manager', color: 'linear-gradient(135deg, #f59e0b, #ef4444)' }
                        ].map((member, i) => (
                            <div key={i} className="glass-card team-card" style={{ padding: '32px', textAlign: 'center', width: '300px' }}>
                                <div style={{ 
                                    width: '120px', 
                                    height: '120px', 
                                    borderRadius: '50%', 
                                    background: member.color, 
                                    margin: '0 auto 24px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                                }}></div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{member.name}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: '500' }}>{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
