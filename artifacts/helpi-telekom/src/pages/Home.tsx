import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Heart, 
  Shield, 
  Clock, 
  Smartphone, 
  Target, 
  Users, 
  TrendingUp, 
  MapPin, 
  ArrowRight,
  CheckCircle2,
  Video,
  Award,
  Lock,
  ChevronRight,
  User,
  Phone,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

// --- ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

// --- HELPER COMPONENT ---
const SectionHeading = ({ pre, title, light = false }: { pre: string, title: string, light?: boolean }) => (
  <div className="mb-12 md:mb-16 max-w-3xl">
    <div className={`flex items-center gap-3 mb-4 font-semibold tracking-wider uppercase text-sm ${light ? 'text-secondary' : 'text-primary/80'}`}>
      <span className={`w-8 h-[2px] ${light ? 'bg-secondary' : 'bg-primary/20'}`}></span>
      {pre}
    </div>
    <h2 className={`text-4xl md:text-5xl lg:text-6xl font-serif font-medium leading-[1.1] ${light ? 'text-white' : 'text-foreground'}`}>
      {title}
    </h2>
  </div>
);

// --- MAIN PAGE ---
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: "Što je Helpi", id: "about" },
    { name: "Rješenje", id: "solution" },
    { name: "Vrijednost", id: "value" },
    { name: "Pilot 100", id: "pilot" },
    { name: "Sigurnost", id: "security" },
    { name: "Kontakt", id: "contact" }
  ];

  return (
    <div className="min-h-[100dvh] bg-background w-full overflow-x-hidden font-sans">
      
      {/* NAVIGATION */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer z-50" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-primary font-bold text-xl leading-none">H</div>
            <span className={`font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-primary' : 'text-white'}`}>
              Helpi <span className="opacity-50 mx-1">x</span> Telekom
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-sm font-medium transition-colors hover:text-secondary ${isScrolled ? 'text-foreground/80' : 'text-white/90'}`}
              >
                {link.name}
              </button>
            ))}
            <Button 
              onClick={() => scrollTo('contact')}
              className={`rounded-full px-6 transition-all ${isScrolled ? 'bg-primary text-white hover:bg-primary/90' : 'bg-white text-primary hover:bg-white/90'}`}
            >
              Započni Pilot
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-primary' : 'text-primary md:text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-primary' : 'text-white'}`} />
            )}
          </button>
        </div>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 flex flex-col gap-6 lg:hidden">
          {navLinks.map((link) => (
            <button 
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-left text-2xl font-serif text-primary border-b border-border/50 pb-4"
            >
              {link.name}
            </button>
          ))}
          <Button onClick={() => scrollTo('contact')} size="lg" className="w-full mt-4 rounded-full text-lg h-14">
            Zatražite Prijedlog
          </Button>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 pb-12 overflow-hidden bg-primary">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-primary/80 to-transparent z-10 pointer-events-none mix-blend-multiply"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary to-transparent z-10 pointer-events-none"></div>
        
        {/* Background Image Area (Right side on desktop, full on mobile) */}
        <div className="absolute inset-0 lg:left-1/2 w-full lg:w-1/2 h-full">
          <img 
            src="/images/hero.png" 
            alt="Student helping senior with tablet" 
            className="w-full h-full object-cover object-center opacity-40 lg:opacity-80"
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                Ekskluzivan B2B Prijedlog
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium text-white leading-[1.05] mb-6">
                Digitalni Navigatori i <span className="text-secondary italic">Premium Asistencija</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-xl md:text-2xl text-white/90 font-light mb-8 max-w-xl">
                Vi povezujete domove kabelima, mi ih povezujemo ljudima.
              </motion.p>
              
              <motion.p variants={fadeIn} className="text-lg text-white/70 mb-10 max-w-md">
                Idemo pretvoriti vašu tehnologiju u nečiji osmijeh. Predlažemo transformaciju iz "pružatelja mreže" u "Life-partner" brend.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => scrollTo('pilot')}
                  className="bg-secondary text-primary hover:bg-secondary/90 rounded-full px-8 h-14 text-base font-semibold"
                >
                  Upoznajte Pilot 100 <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => scrollTo('about')}
                  className="bg-white/10 text-white border-white/30 hover:bg-white/20 rounded-full px-8 h-14 text-base backdrop-blur-sm"
                >
                  Što je Helpi?
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT HELPI */}
      <section id="about" className="py-24 md:py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-12 gap-16 items-center"
          >
            <div className="lg:col-span-5">
              <SectionHeading pre="Koncept" title="Operativni sustav za međugeneracijsku podršku." />
              <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed mb-6">
                Putem vlastite digitalne platforme, na lokaciju (u dom korisnika) šaljemo provjerene i educirane studente – <strong>Helpi asistente</strong>.
              </motion.p>
              <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed mb-8">
                Naš cilj nije samo "pomoć", već pružanje sigurnosti, druženja i logističke podrške seniorima, uz potpunu transparentnost za njihovu djecu koja najčešće i ugovaraju uslugu.
              </motion.p>
              
              <motion.div variants={fadeIn} className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                <div>
                  <div className="text-4xl font-serif text-primary mb-2">150+</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Selektiranih studenata</div>
                </div>
                <div>
                  <div className="text-4xl font-serif text-primary mb-2">ZG</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Operativni teritorij</div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:col-span-7 relative">
              <div className="absolute -inset-4 bg-secondary/10 rounded-[2rem] transform -rotate-3"></div>
              <motion.img 
                variants={scaleUp}
                src="/images/strategic-fit.png" 
                alt="Student chatting with senior" 
                className="relative rounded-[2rem] shadow-2xl object-cover w-full h-[500px]"
              />
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[240px]"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="font-bold text-primary">Status: Sigurno</div>
                </div>
                <p className="text-sm text-muted-foreground">Digitalna transparentnost za članove obitelji u stvarnom vremenu.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE SOLUTION */}
      <section id="solution" className="py-24 md:py-32 bg-slate-50 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <motion.div variants={fadeIn} className="inline-block mb-6">
              <span className="bg-secondary/20 text-primary px-4 py-2 rounded-full text-sm font-bold tracking-wide uppercase">
                Zašto Helpi?
              </span>
            </motion.div>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-serif text-primary mb-6">
              Vaši ključni korisnici traže više od gigabajta – <span className="italic text-secondary">traže vrijeme i sigurnost.</span>
            </motion.h2>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Smartphone className="w-8 h-8 text-secondary" />,
                title: "Digitalna podrška",
                desc: "Pomoć pri korištenju vaših usluga (MaxTV, aplikacije, video pozivi s obitelji)."
              },
              {
                icon: <MapPin className="w-8 h-8 text-secondary" />,
                title: "Logistika i pratnja",
                desc: "Odlazak u ljekarnu, trgovinu, pratnja liječniku ili opuštajuća šetnja."
              },
              {
                icon: <Heart className="w-8 h-8 text-secondary" />,
                title: "Pomoć u kućanstvu",
                desc: "Sitni poslovi koji seniorima vraćaju neovisnost i dostojanstvo u vlastitom domu."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                className="bg-white rounded-3xl p-10 shadow-sm border border-border/50 hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-secondary/10 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VALUE FOR TELEKOM (STRATEGIC FIT) */}
      <section id="value" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading pre="Strateški Fit" title="Vrijednost za Telekom" />
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6 lg:gap-10"
          >
            {[
              {
                icon: <Shield />,
                title: "Retention & Loyalty",
                desc: "Usluga koja rješava stvarne obiteljske probleme (Sandwich Generation) stvara neraskidivu emotivnu vezu s vašim brendom."
              },
              {
                icon: <Award />,
                title: "Premium Brand Image",
                desc: "Transformacija iz puko utilitarnog 'pružatelja mreže' u stvarni 'Life-partner' brend koji razumije potrebe društva."
              },
              {
                icon: <Video />,
                title: "Hero Content (The 5 Stories)",
                desc: "Autentične video priče o spajanju seniora s tehnologijom – idealno za moćne native kampanje i godišnje ESG izvještaje."
              },
              {
                icon: <TrendingUp />,
                title: "Novi Revenue Stream",
                desc: "Ogroman potencijal za 'Family Care' pakete kao fiksni add-on na redovnom mjesečnom računu u budućnosti."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                className="flex gap-6 p-8 rounded-3xl bg-slate-50 hover:bg-primary hover:text-white group transition-colors duration-500 cursor-default border border-border/50 hover:border-primary"
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 rounded-full bg-white group-hover:bg-secondary/20 flex items-center justify-center text-primary group-hover:text-secondary transition-colors">
                    {item.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-white text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground group-hover:text-white/80 leading-relaxed transition-colors">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PILOT 100 MODEL */}
      <section id="pilot" className="py-24 md:py-32 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <SectionHeading pre="Model Suradnje" title='Projekt "Pilot 100"' light />
            <p className="text-xl text-white/80 font-light mt-6">
              Tromjesečni pilot projekt koji u potpunosti (end-to-end) operativno vodi Helpi. <strong className="text-secondary font-medium">Zero-Effort Model</strong> za vas.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 relative"
          >
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-white/10 z-0"></div>

            {[
              {
                step: "01",
                title: "Targeting",
                desc: "Fokus na premium segment korisnika koji brine o roditeljima ili na same vitalne seniore u mreži."
              },
              {
                step: "02",
                title: "Inbound Selection",
                desc: "Telekom šalje SMS/Push obavijest o ekskluzivnom benefitu. Sva daljnja logistika odvija se na Helpi platformi."
              },
              {
                step: "03",
                title: "Proof of Concept",
                desc: "Isporuka usluge i dokumentiranje 5-6 vrhunskih priča koje dokazuju društveni utjecaj partnerstva."
              }
            ].map((step, i) => (
              <motion.div key={i} variants={fadeIn} className="relative z-10 bg-primary-foreground/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-secondary text-primary font-bold text-2xl flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-[0_0_30px_rgba(255,170,0,0.3)]">
                  {step.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 md:text-left text-center">{step.title}</h3>
                <p className="text-white/70 leading-relaxed md:text-left text-center">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECURITY & LOGISTICS */}
      <section id="security" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <SectionHeading pre="Managed Service" title="Sigurnost i Logistika" />
              
              <div className="space-y-8">
                {[
                  { title: "Stroga Selekcija", desc: "Svaki asistent prolazi stručni intervju i provjeru identiteta." },
                  { title: "Bez stresa i neugodnosti", desc: "Komunikacija usluge je postavljena kao 'Tehnička podrška uživo' i 'Premium asistencija', čime korisnicima pružamo ugodno i sigurno iskustvo." },
                  { title: "Pravna čistoća", desc: "Helpi isporučuje gotovu uslugu; Telekom nema nikakvog pravnog dodira s organizacijom rada studenata." },
                  { title: "0 € Check-out", desc: "Integracija vaučera u aplikaciji — potpuno besplatno iskustvo za korisnika, Telekom plaća zakupljeni kontingent." }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-5">
                    <div className="mt-1">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary mb-2">{item.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-[2rem] transform rotate-3 scale-105"></div>
              <img 
                src="/images/logistics.png" 
                alt="Confident student assistant" 
                className="relative rounded-[2rem] shadow-xl w-full h-[600px] object-cover"
              />
              
              <div className="absolute top-10 -right-8 bg-white p-5 rounded-2xl shadow-lg flex items-center gap-4 hidden md:flex">
                <Lock className="w-8 h-8 text-secondary" />
                <div>
                  <div className="font-bold text-primary">100% Provjereno</div>
                  <div className="text-sm text-muted-foreground">Managed by Helpi</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 md:py-32 bg-slate-50 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Spremni za prvi korak?</h2>
            <p className="text-xl text-muted-foreground">Kontaktirajte nas za detaljnu prezentaciju i razradu Pilot projekta za Hrvatski Telekom.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              { name: "Stipe Splivalo", role: "Operativni direktor", phone: "091 4554 0303" },
              { name: "Marko Strugar", role: "Voditelj projekta (Med. tehničar)", phone: "099 543 4247" },
              { name: "Ana Penović", role: "Marketing & PR", phone: "098 736 555" }
            ].map((contact, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-white rounded-3xl p-8 text-center shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="w-20 h-20 rounded-full bg-primary/5 mx-auto mb-6 flex items-center justify-center text-primary">
                  <User className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">{contact.name}</h3>
                <p className="text-secondary font-medium mb-6">{contact.role}</p>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="inline-flex items-center justify-center gap-2 text-primary font-bold hover:text-secondary transition-colors bg-slate-50 py-3 px-6 rounded-full w-full">
                  <Phone className="w-4 h-4" /> {contact.phone}
                </a>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <Button size="lg" className="rounded-full h-16 px-12 text-lg bg-primary text-white hover:bg-primary/90 shadow-xl shadow-primary/20">
              Zatražite cjeloviti B2B prijedlog (PDF)
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-white/50 py-12 border-t border-white/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-secondary/50 flex items-center justify-center text-white font-bold text-xs">H</div>
            <span className="font-bold text-white tracking-tight">Helpi <span className="opacity-50 mx-1">x</span> Telekom</span>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Helpi platforma. B2B Interni Prijedlog.</p>
        </div>
      </footer>

    </div>
  );
}
