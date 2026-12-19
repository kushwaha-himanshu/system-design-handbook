import Link from 'next/link';
export default function NotFound(){return <div className="page-width empty-state"><h1>Page not found</h1><p>The requested lesson or page does not exist.</p><Link href="/" className="primary-button">Return home</Link></div>}
