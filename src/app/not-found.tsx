import Link from "next/link";
export default function NotFound() { return <div className="container not-found"><strong>404</strong><h1>That page wandered off.</h1><p>The page you are looking for may have moved or no longer exists.</p><Link href="/" className="button button-dark">Back to home</Link></div>; }
