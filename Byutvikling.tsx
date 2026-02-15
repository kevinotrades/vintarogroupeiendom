import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import byutviklingHero from "@/assets/byutvikling-hero.jpg";
import cityDevImage from "@/assets/city-dev-image.jpg";
import aboutImage from "@/assets/about-image.jpg";

const Byutvikling = () => {
  return (
    <main className="bg-background">
      <Header />

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img src={byutviklingHero} alt="Byutvikling" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/40" />
        </div>
        <div className="relative h-full flex flex-col justify-end pb-24 px-6 md:px-12">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-hero text-foreground"
          >
            Byutvikling
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-cream py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={cityDevImage} alt="Byutvikling" className="w-full h-[400px] md:h-[500px] object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <p className="text-olive text-lg md:text-xl leading-relaxed">
              Byutvikling angår alle. Alle som bor, lever, jobber og eksisterer i en by. Det forplikter.
              Vintaro Eiendom har ambisjon om å bli en ledende byutvikler. Vi utvikler og forvalter eiendom
              for oss selv, leietakere, næringsliv og byens brukere og besøkende.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-background overflow-hidden py-12">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="marquee-text text-foreground/15 mx-8">
              Med hjerte for by.{" "}
            </span>
          ))}
          {[...Array(4)].map((_, i) => (
            <span key={`dup-${i}`} className="marquee-text text-foreground/15 mx-8">
              Med hjerte for by.{" "}
            </span>
          ))}
        </div>
      </div>

      {/* Hvordan vi jobber */}
      <section className="bg-background py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-section-title text-foreground mb-12"
          >
            Sånn jobber vi
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-foreground/80 text-base md:text-lg leading-relaxed mb-8"
          >
            Byutvikling er ikke å bygge noe som ser ut som en by. Det er å utvikle steder som har de kvalitetene
            en by har, som oppleves og føles som en by.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground text-base leading-relaxed mb-8"
          >
            Når vi driver med byutvikling så gjør vi det metodisk og kunnskapsbasert. Vi starter alltid prosessen
            med å kartlegge og analysere, lære og forstå hele det stedet eller området vi skal utvikle i.
            Vi søker alltid å ivareta et steds eksisterende kvaliteter og ha respekt for historikk og stedstilhørighet.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-base leading-relaxed"
          >
            Deretter snakker vi med folk. Vi spør, graver, lytter og registrerer. Dette for å finne ut av hva
            folk som bor, lever, besøker og jobber i området savner.
          </motion.p>
        </div>
      </section>

      {/* Image + bærekraft */}
      <section className="bg-secondary py-24 md:py-32 px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-section-title text-foreground mb-8">
              Bærekraftig byutvikling for alle
            </h2>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              Vi vil alltid søke å bidra til at de kommunene vi samarbeider med kan nå sine mål og ambisjoner
              for egen by. Vi tenker helhet i vår portefølje – vi forsøker å tenke helt, ikke stykkevis og delt.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={aboutImage} alt="Bærekraft" className="w-full h-[400px] md:h-[500px] object-cover" />
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Byutvikling;
