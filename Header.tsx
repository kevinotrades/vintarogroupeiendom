import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "@/assets/vintaro-logo.png";

const navLinks = [
  { label: "Om oss", href: "/om-oss" },
  { label: "Byutvikling", href: "/byutvikling" },
  { label: "Nyheter", href: "/nyheter" },
  { label: "Kontakt", href: "/kontakt" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 transition-colors duration-300 ${scrolled ? "bg-cream" : ""}`}>
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Vintaro Eiendom" className={`h-20 md:h-24 transition-all duration-300 ${scrolled ? "brightness-[0.15] sepia saturate-[3] hue-rotate-[90deg]" : "brightness-[10]"}`} />
        </Link>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${scrolled ? "border-olive/30 text-olive hover:bg-olive/10" : "border-foreground/30 hover:bg-foreground/10"}`}
          aria-label="Meny"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background flex items-center justify-center"
          >
            <ul className="space-y-8 text-center">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-hero text-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
