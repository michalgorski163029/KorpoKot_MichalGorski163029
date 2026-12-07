import 'bootstrap/dist/css/bootstrap.min.css';
import Link from 'next/link';
export const metadata={title:'KorpoKot'};
export default function Layout({children}) { return <html lang="pl"><body className="bg-light"><nav className="navbar navbar-dark bg-dark"><div className="container"><Link className="navbar-brand" href="/">🐈 KorpoKot</Link><Link className="btn btn-outline-light" href="/koty/nowy">Zatrudnij kota</Link></div></nav><main className="container py-4">{children}</main></body></html>; }
