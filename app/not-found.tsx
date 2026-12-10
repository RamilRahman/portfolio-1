import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="page wrap"><div className="in">
      <span className="mono">404</span>
      <h1>Page not found.</h1>
      <p className="lede">The page you are looking for does not exist or has moved.</p>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/">Back to Home</Link></p>
    </div></div>
  );
}
