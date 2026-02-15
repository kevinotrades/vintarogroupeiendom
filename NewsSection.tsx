import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import news1 from "@/assets/news-1.jpg";
import news2 from "@/assets/news-2.jpg";
import aboutImage from "@/assets/about-image.jpg";
import cityDevImage from "@/assets/city-dev-image.jpg";

const newsItems = [
  {
    image: news1,
    title: "Slik blir nye Marienlyst – Ferd Eiendom åpner NRK-området for byen",
  },
  {
    image: news2,
    title: "Salgssuksess på Kobberkvartalet: Fremskynder neste salgsstart til november",
  },
  {
    image: aboutImage,
    title: "Nå er de endelige planene for Trekanttomten klare",
  },
  {
    image: cityDevImage,
    title: "Planprosessen for Vitaminen går videre – sendes på høring",
  },
];

const NewsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % newsItems.length);
  const prev = () => setCurrent((c) => (c - 1 + newsItems.length) % newsItems.length);

  return (
    <section id="nyheter" className="bg-background py-24 md:py-32 px-6 md:px-12">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-section-title text-foreground">Siste nytt</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-foreground/30 flex items-center justify-center hover:bg-foreground/10 transition-colors"
            aria-label="Forrige"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-muted-foreground">
            {current + 1}/{newsItems.length}
          </span>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-foreground/30 flex items-center justify-center hover:bg-foreground/10 transition-colors"
            aria-label="Neste"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {newsItems.map((item, i) => (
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
            <h3 className="text-foreground text-sm leading-snug font-medium group-hover:text-accent transition-colors">
              {item.title}
            </h3>
            <span className="text-muted-foreground text-xs mt-2 block">Les mer</span>
            <div className="mt-3 border-t border-border" />
          </motion.a>
        ))}
      </div>

      <motion.a
        href="#"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-12 inline-flex items-center gap-2 text-accent text-sm tracking-wide hover:text-foreground transition-colors border-b border-accent/50 pb-1"
      >
        Se alle nyheter
      </motion.a>
    </section>
  );
};

export default NewsSection;
