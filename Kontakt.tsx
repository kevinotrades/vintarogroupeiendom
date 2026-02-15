import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import kontaktHero from "@/assets/kontakt-hero.jpg";

const Kontakt = () => {
  return (
    <main className="bg-background">
      <Header />

      {/* Marquee header */}
      <section className="pt-32 pb-8 bg-cream overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-olive font-light mx-4" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1 }}>
              Kontakt oss.{" "}
            </span>
          ))}
          {[...Array(4)].map((_, i) => (
            <span key={`dup-${i}`} className="text-olive/20 font-light mx-4" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1, WebkitTextStroke: "1px hsl(150 15% 12% / 0.3)", color: "transparent" }}>
              Kontakt oss.{" "}
            </span>
          ))}
        </div>
      </section>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-12 py-16 bg-cream"
      >
        <img src={kontaktHero} alt="Kontakt oss" className="w-full h-[400px] md:h-[600px] object-cover max-w-6xl mx-auto" />
      </motion.div>

      {/* Contact info */}
      <section className="bg-cream py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-olive text-2xl md:text-4xl font-light leading-tight mb-16"
          >
            Ta gjerne kontakt med oss for en prat eller for å gi dine innspill
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-olive text-sm font-medium uppercase tracking-wide mb-4">Kontaktinfo</h3>
              <p className="text-olive/70 text-base leading-relaxed">
                Molde, Sandefjord, Flekkefjord<br />
                Norge
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-olive text-sm font-medium uppercase tracking-wide mb-4">E-post & Telefon</h3>
              <p className="text-olive/70 text-base leading-relaxed">
                <a href="mailto:post@vintaroeiendom.no" className="hover:text-olive transition-colors">
                  post@vintaroeiendom.no
                </a>
                <br />
                <a href="tel:+4747514551" className="hover:text-olive transition-colors">
                  +47 47 51 45 51
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Kontakt;
