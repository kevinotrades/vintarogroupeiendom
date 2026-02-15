import { motion } from "framer-motion";
import aboutImage from "@/assets/about-image.jpg";

const AboutSection = () => {
  return (
    <section id="om-oss" className="bg-background py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">
        {/* Text */}
        <div className="px-6 md:px-12 lg:px-16 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-lg"
          >
            Vi tar vare på historien, forstår nåtiden og utvikler for fremtiden.
            Vintaro Eiendom er en ansvarlig og langsiktig byutvikler. Med grundighet,
            nytenking og stort bærekraftsengasjement skaper vi verdi utover
            økonomisk avkastning.
          </motion.p>

          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 inline-flex items-center gap-2 text-accent text-sm tracking-wide hover:text-foreground transition-colors border-b border-accent/50 pb-1 self-start"
          >
            Om oss
          </motion.a>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="px-6 md:px-12 lg:px-0 lg:pr-16"
        >
          <img
            src={aboutImage}
            alt="Byutvikling"
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="mt-24 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="marquee-text text-foreground/15 mx-8">
              Varige verdier og tydelige spor.{" "}
            </span>
          ))}
          {[...Array(4)].map((_, i) => (
            <span key={`dup-${i}`} className="marquee-text text-foreground/15 mx-8">
              Varige verdier og tydelige spor.{" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
