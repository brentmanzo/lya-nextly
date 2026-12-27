import Link from "next/link";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Company", href: "#company" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Link href="/" className="footer__mark">
          LYA Dynamics
        </Link>
        <div className="footer__row">
          <ul className="footer__links">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav__link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="footer__legal">
            Copyright © {new Date().getFullYear()} LYA Dynamics
          </p>
        </div>
      </div>
    </footer>
  );
}
