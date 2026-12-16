import Link from 'next/link'
import './Footer.scss'

const footer_links = [
    {
        title: "Categories",
        items: [
            { name: "Fashion", href: "/" },
            { name: "Jewelry", href: "/" },
            { name: "Sports", href: "/" },
            { name: "Electronics", href: "/" },
            { name: "Indoor", href: "/" },
        ],
    },
    {
        title: "Shopping",
        items: [
            { name: "Payments", href: "/" },
            { name: "Delivery options", href: "/" },
            { name: "Buyer protection", href: "/" },
        ],
    },
    {
        title: "Customer care",
        items: [
            { name: "Help center", href: "/" },
            { name: "Terms & Conditions", href: "/" },
            { name: "Privacy policy", href: "/" },
            { name: "Returns & refund", href: "/" },
            { name: "Survey & feedback", href: "/" },
        ],
    },
    {
        title: "Pages",
        items: [
            { name: "About Us", href: "/" },
            { name: "Shop", href: "/" },
            { name: "Contact Us", href: "/" },
            { name: "Services", href: "/" },
            { name: "Blog", href: "/" },
        ],
    },
];

const socials = [
    { icon: "/icons/twitter.svg", label: "Twitter", href: "/" },
    { icon: "/icons/facebook.svg", label: "Facebook", href: "/" },
    { icon: "/icons/linkedin.svg", label: "LinkedIn", href: "/" },
    { icon: "/icons/instagram.svg", label: "Instagram", href: "/" },
];

export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="box">
                    <div className="item">
                        <h2 className="logo">
                            <img src="/icons/logo.svg" alt="Local Face" />
                        </h2>
                        <p>Subscribe to Our Newsletter:</p>
                        <span>Receive Updates on New Arrivals and Special Promotions!</span>

                        <form className="inputDiv" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email here"
                                aria-label="Email address"
                            />
                            <button type="submit">Submit</button>
                        </form>

                        <div className="social-links">
                            {socials.map((s) => (
                                <Link key={s.label} href={s.href} aria-label={s.label}>
                                    <img src={s.icon} alt="" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="content">
                        {
                            footer_links.map((group) => (
                                <ul key={group.title}>
                                    <li><h3>{group.title}</h3></li>
                                    {
                                        group.items.map((link) => (
                                            <li key={link.name}>
                                                <Link href={link.href}>{link.name}</Link>
                                            </li>
                                        ))
                                    }
                                </ul>
                            ))
                        }
                    </div>
                </div>

                <span className="copyright">© 2023 Local Face Inc. All rights reserved</span>
            </div>
        </footer>
    )
}