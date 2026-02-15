import { motion } from "framer-motion";
import cityDevImage from "@/assets/city-dev-image.jpg";

const CityDevSection = () => {
  return (
    <section id="byutvikling" className="bg-secondary py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="px-6 md:px-12 lg:px-0 lg:pl-16 order-2 lg:order-1"
        >
          <img
            src={cityDevImage}
            alt="Byutvikling"
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
        </motion.div>

        {/* Text */}
        <div className="px-6 md:px-12 lg:px-16 flex flex-col justify-center order-1 lg:order-2">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-lg"
          >
            Som byutvikler har vi stor påvirkning på menneskers liv og livskvalitet.
            Det vi foretar oss blir sett på og vurdert ut fra hvor godt vi lykkes
            med å tilrettelegge for bedre nabolag, bedre bydeler og bedre byer.
          </motion.p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <motion.a
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 text-accent text-sm tracking-wide hover:text-foreground transition-colors border-b border-accent/50 pb-1"
            >
              Byutvikling
            </motion.a>
            <motion.a
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 text-muted-foreground text-sm tracking-wide hover:text-foreground transition-colors border-b border-muted-foreground/30 pb-1"
            >
              Medvirkning
            </motion.a>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-24 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap" style={{ animationDirection: "reverse" }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} className="marquee-text text-foreground/10 mx-8">
              Langsiktig byutvikling.{" "}
            </span>
          ))}
          {[...Array(4)].map((_, i) => (
            <span key={`dup-${i}`} className="marquee-text text-foreground/10 mx-8">
              Langsiktig byutvikling.{" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CityDevSection;
