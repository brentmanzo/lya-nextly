"use client";
import Link from "next/link";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Company", href: "#company" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  return (
    <Disclosure as="header" className="nav">
      {({ open, close }) => (
        <>
          <nav className="container nav__bar" aria-label="Main">
            <Link href="/" className="wordmark">
              LYA Dynamics
            </Link>
            <ul className="nav__links">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <DisclosureButton
              className="nav__toggle"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? (
                <XMarkIcon width={24} height={24} aria-hidden="true" />
              ) : (
                <Bars3Icon width={24} height={24} aria-hidden="true" />
              )}
            </DisclosureButton>
          </nav>
          <DisclosurePanel as="ul" className="container nav__panel">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav__link"
                  onClick={() => close()}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
};
