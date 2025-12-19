export default function Footer() {
    return (
        <footer style={{ borderTop: '1px solid var(--card-border)', padding: '60px 0', marginTop: '80px' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '20px' }}>&copy; {new Date().getFullYear()} AntiGravity Learning. All rights reserved.</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', color: '#a1a1aa' }}>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Contact</a>
                </div>
            </div>
        </footer>
    );
}
