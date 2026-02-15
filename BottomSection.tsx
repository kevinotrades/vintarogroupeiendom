import { motion } from "framer-motion";
import bottom1 from "@/assets/bottom-1.jpg";
import bottom2 from "@/assets/bottom-2.jpg";

const BottomSection = () => {
  return (
    <section className="bg-secondary py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center gap-x-4 gap-y-6"
        >
          <span className="text-section-title text-foreground">Det handler om</span>
          <span className="text-section-title text-accent">mangfold,</span>

          <motion.img
            src={bottom1}
            alt="Fellesskap"
            className="w-48 h-32 object-cover inline-block rounded-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />

          <span className="text-section-title text-foreground">samhold,</span>
          <span className="text-section-title text-foreground">holdbarhet.</span>

          <motion.img
            src={bottom2}
            alt="Bærekraft"
            className="w-48 h-32 object-cover inline-block rounded-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          />

          <span className="text-section-title text-foreground">Akkurat som</span>
          <span className="text-section-title text-foreground">hos oss i</span>
          <span className="text-section-title text-accent">Vintaro Eiendom</span>
        </motion.div>

        <motion.a
          href="#om-oss"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 inline-flex items-center gap-2 text-accent text-sm tracking-wide hover:text-foreground transition-colors border-b border-accent/50 pb-1"
        >
          Om oss
        </motion.a>
      </div>
    </section>
  );
};

export default BottomSection;
