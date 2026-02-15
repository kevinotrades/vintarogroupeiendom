import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Familie i leilighet"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <div className="relative h-full flex flex-col justify-end pb-24 px-6 md:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-hero text-foreground max-w-4xl"
        >
          Langsiktig
          <br />
          Byutvikler
        </motion.h1>

        <motion.a
          href="#om-oss"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-8 flex items-center gap-3 text-foreground/80 hover:text-foreground transition-colors group"
        >
          <span className="text-sm tracking-wide">Les mer</span>
          <span className="w-10 h-10 rounded-full border border-dashed border-foreground/40 flex items-center justify-center group-hover:border-foreground transition-colors">
            <ChevronDown className="w-4 h-4" />
          </span>
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
