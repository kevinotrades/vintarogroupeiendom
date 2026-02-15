import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import omOssHero from "@/assets/om-oss-hero.jpg";
import aboutImage from "@/assets/about-image.jpg";
import cityDevImage from "@/assets/city-dev-image.jpg";
import { Link } from "react-router-dom";

const values = [
  {
    title: "Troverdighet",
    text: "Det er samsvar mellom det vi sier og det vi gjør til enhver tid. Vi holder ord.",
  },
  {
    title: "Eventyrlyst",
    text: "Vi tør å utfordre og vi har mot til å gå utenfor komfortsonen.",
  },
  {
    title: "Lagspill",
    text: "Vi jobber kunnskapsbasert og vet at resultater best oppnås gjennom gode samarbeid med seriøse og kompetente partnere.",
  },
  {
    title: "Langsiktighet",
    text: "Når vi går inn i et prosjekt så skal det være med visshet om at vi har evne og vilje til å stå løpet ut.",
  },
];

const OmOss = () => {
  return (
    <main className="bg-background">
      <Header />

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div className="relative h-full flex flex-col justify-end pb-24 px-6 md:px-12">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-hero text-foreground"
          >
            Om oss
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-cream py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-olive text-lg md:text-2xl leading-relaxed"
          >
            Vintaro Eiendom er en ansvarlig og langsiktig byutvikler som utvikler, selger og leier ut eiendommer,
            hovedsakelig i Oslo-området. Med en tydelig visjon om å skape varige verdier og sette tydelige spor
            har vi et langsiktig perspektiv på byutvikling.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-olive/70 text-base md:text-lg leading-relaxed mt-8"
          >
            Selskapet er bevisst sitt ansvar for hvordan prosjektene påvirker menneskers liv og livskvalitet,
            og legger derfor stor vekt på å ta vare på historien, forstå nåtiden og utvikle for fremtiden.
          </motion.p>
        </div>
      </section>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <img src={omOssHero} alt="Teamet i Vintaro Eiendom" className="w-full h-[500px] md:h-[600px] object-cover" />
      </motion.div>

      {/* Vision & Values */}
      <section className="bg-background py-24 md:py-32 px-6 md:px-12">
        {/* Marquee */}
        <div className="overflow-hidden mb-20">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="marquee-text text-foreground/15 mx-8">
                Vår visjon og våre verdier.{" "}
              </span>
            ))}
            {[...Array(4)].map((_, i) => (
              <span key={`dup-${i}`} className="marquee-text text-foreground/15 mx-8">
                Vår visjon og våre verdier.{" "}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-section-title text-foreground mb-16"
          >
            Vi skal skape varige verdier og sette tydelige spor
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h3 className="text-accent text-lg font-medium mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Oslo text */}
      <section className="bg-secondary py-24 md:py-32 px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={aboutImage} alt="Oslo" className="w-full h-[400px] md:h-[500px] object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              Oslo er alle fire årstider. Det er sol og regn, snø og trikkeskinner. Det er mangfold.
              Mangfold av mennesker, av tjenester, arkitektur og aktiviteter. Det er skolegård, bakgård,
              borggård og gårdsplass. Det er mangfold, samhold, holdbart. Akkurat som hos oss i Vintaro Eiendom.
            </p>
            <Link
              to="/byutvikling"
              className="mt-8 inline-flex items-center gap-2 text-accent text-sm tracking-wide hover:text-foreground transition-colors border-b border-accent/50 pb-1 self-start"
            >
              Byutvikling
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default OmOss;
