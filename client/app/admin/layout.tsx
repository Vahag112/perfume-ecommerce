import './Admin.scss'
import Link from 'next/link'

export default function AdminLayout({
    children
}: {
    children: React.ReactNode
}) {

    return (
        <div className="admin-layout">

            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <Link href="/">LOCAL FACE</Link>
                    <span>ADMIN PANEL</span>
                </div>

                <nav className="admin-nav">

                    <Link href="/admin">
                        Dashboard
                    </Link>

                    <Link href="/admin/products">
                        Products
                    </Link>

                    <Link href="/admin/orders">
                        Orders
                    </Link>

                    <Link href="/admin/users">
                        Users
                    </Link>

                    <Link href="/admin/reviews">
                        Reviews
                    </Link>

                </nav>

                <div className="admin-sidebar-bottom">
                    <Link href="/">
                        Back to website
                    </Link>
                </div>

            </aside>

            <div className="admin-main">

                <header className="admin-header">
                    <h2>Admin Panel</h2>
                    <span>Management Dashboard</span>
                </header>

                <main className="admin-content">
                    {children}
                </main>

            </div>

        </div>
    )
}