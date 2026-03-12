"use client";

import { useState, useEffect } from "react";
import { FiShoppingBag } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import Link from "next/link";
import { useCart } from "./cart/CartProvider";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Tienda", href: "/collections" },
  { name: "Lectura y Servicios", href: "/services" },
  { name: "Nosotros", href: "/about" },
  { name: "Contacto", href: "/#contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary-dark/95 backdrop-blur-md shadow-lg shadow-purple-900/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="text-2xl md:text-3xl font-light tracking-wider text-white">
              <span className="italic text-secondary">Astrale</span>
              <span className="text-white/80 text-lg md:text-xl ml-1">
                Moxie
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-sm text-white/80 hover:text-secondary transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-secondary transition-all duration-300 group-hover:w-3/4" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/flow?type=cart"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-secondary hover:text-secondary"
              aria-label="Carrito"
            >
              <FiShoppingBag size={18} />
              {itemCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-primary-dark">
                  {itemCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light"
            >
              Agendar
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white/80 hover:text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-primary-dark/95 backdrop-blur-md border-t border-white/5 px-4 pb-4 pt-2 space-y-1">
          <Link
            href="/flow?type=cart"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-white/80 transition-all duration-300 hover:border-secondary hover:text-secondary"
          >
            <FiShoppingBag size={16} />
            Carrito
            {itemCount > 0 ? (
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-primary-dark">
                {itemCount}
              </span>
            ) : null}
          </Link>
          <Link
            href="/booking"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg bg-secondary px-4 py-3 text-center font-semibold text-primary-dark transition-all duration-300 hover:bg-secondary-light"
          >
            Agendar
          </Link>
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-white/80 hover:text-secondary hover:bg-white/5 rounded-lg transition-all duration-300"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
