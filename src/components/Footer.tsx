import Link from "next/link";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
  { name: "Acerca de", href: "#nosotros" },
  { name: "Política de privacidad", href: "#" },
  { name: "Aviso legal", href: "#" },
  { name: "Política de cookies", href: "#" },
];

const socialLinks = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn", color: "hover:bg-blue-600" },
  { icon: FaInstagram, href: "#", label: "Instagram", color: "hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-600" },
  { icon: FaFacebookF, href: "#", label: "Facebook", color: "hover:bg-blue-700" },
];

export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-white/5">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-primary via-accent-purple/40 to-primary py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left - CTA */}
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-light italic text-secondary-light leading-relaxed">
                ¿Te gustaría recibir lanzamientos,
                <br />
                lecturas y descuentos astrales?
              </h3>
            </div>

            {/* Center - Form */}
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <input
                type="email"
                placeholder="Introduce tu correo"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all duration-300"
              />
              <button className="px-6 py-3 bg-white text-primary-dark font-semibold rounded-lg hover:bg-secondary hover:text-white transition-all duration-300 whitespace-nowrap">
                Suscribirme
              </button>
            </div>

            {/* Right - Social */}
            <div className="text-center">
              <p className="text-white/70 text-sm mb-3">Síguenos</p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 ${social.color} hover:scale-110`}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
              <p className="text-white/70 text-sm mt-2">Contáctanos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <p className="text-white/40 text-sm">
            Copyright © Astrale Moxie {new Date().getFullYear()}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            {footerLinks.map((link, i) => (
              <span key={link.name} className="flex items-center gap-2">
                {i > 0 && <span className="text-white/20">|</span>}
                <Link
                  href={link.href}
                  className="text-white/40 hover:text-secondary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
