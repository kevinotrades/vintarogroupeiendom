import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import news1 from "@/assets/news-1.jpg";
import news2 from "@/assets/news-2.jpg";
import aboutImage from "@/assets/about-image.jpg";
import cityDevImage from "@/assets/city-dev-image.jpg";
import heroImage from "@/assets/hero-image.jpg";
import bottom1 from "@/assets/bottom-1.jpg";

const newsItems = [
  {
    image: news1,
    date: "23.10.2025",
    title: "Slik blir nye Marienlyst – Vintaro Eiendom åpner NRK-området for byen",
  },
  {
    image: news2,
    date: "27.10.2025",
    title: "Salgssuksess på Kobberkvartalet: Fremskynder neste salgsstart til november",
  },
  {
    image: aboutImage,
    date: "06.10.2025",
    title: "Nå er de endelige planene for Trekanttomten klare",
  },
  {
    image: cityDevImage,
    date: "02.10.2025",
    title: "Planprosessen for Vitaminen går videre – sendes på høring",
  },
  {
    image: heroImage,
    date: "10.09.2025",
    title: "Er du opptatt av byutvikling i Ski sentrum?",
  },
  {
    image: bottom1,
    date: "25.08.2025",
    title: "Vil du være med og realisere nye investeringer?",
  },
];

const Nyheter = () => {
  return (
    <main className="bg-background">
      <Header />

      {/* Marquee header */}
      <section className="pt-32 pb-8 bg-cream overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-olive font-light mx-4" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1 }}>
              Siste nytt fra oss.{" "}
            </span>
          ))}
          {[...Array(4)].map((_, i) => (
            <span key={`dup-${i}`} className="text-olive/20 font-light mx-4" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1, WebkitTextStroke: "1px hsl(150 15% 12% / 0.3)", color: "transparent" }}>
              Siste nytt fra oss.{" "}
            </span>
          ))}
        </div>
      </section>

      {/* Featured article */}
      <section className="bg-cream py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={newsItems[0].image} alt={newsItems[0].title} className="w-full h-[400px] object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <span className="text-olive/60 text-xs uppercase tracking-widest mb-3">
              Nyheter | {newsItems[0].date}
            </span>
            <h2 className="text-olive text-2xl md:text-3xl font-light leading-tight mb-6">
              {newsItems[0].title}
            </h2>
            <a href="#" className="inline-flex items-center gap-2 text-olive text-sm tracking-wide hover:text-olive/70 transition-colors border-b border-olive/30 pb-1 self-start">
              Les mer
            </a>
          </motion.div>
        </div>
      </section>

      {/* News grid */}
      <section className="bg-cream pb-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.slice(1).map((item, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group block"
            >
              <div className="overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-olive/50 text-xs uppercase tracking-widest">
                Nyheter | {item.date}
              </span>
              <h3 className="text-olive text-sm leading-snug font-medium mt-2 group-hover:text-olive/70 transition-colors">
                {item.title}
              </h3>
              <span className="text-olive/50 text-xs mt-2 block">Les mer</span>
              <div className="mt-3 border-t border-olive/20" />
            </motion.a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Nyheter;
