import { ArrowRight, TrendingUp, Eye, Target, Zap, Rocket, X, Crown, Flame, Star, LogOut } from 'lucide-react';
import { useState, useEffect, createElement } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthModal } from './components/AuthModal';
import { ContactForm } from './components/ContactForm';

function AppContent() {
  const { session, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [inView, setInView] = useState({});
  const [selectedService, setSelectedService] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const services = {
    0: {
      title: "Upravljanje društvenim mrežama.",
      icon: Target,
      fullDesc: "Kreiramo i objavljujemo sadržaj koji privlači potencijalne klijente.",
      details: [
        "Strateško planiranje i kalendar sadržaja",
        "Dnevno upravljanje računima",
        "Kreiranje privlačnog vizuelnog sadržaja",
        "Upravljanje zajednice i interakcija sa klijentima",
        "Analitika i mesečni izveštaji",
        "Rast pratilaca i angažovanje"
      ]
    },
    1: {
      title: "Taktičko oglašavanje.",
      icon: Zap,
      fullDesc: "Prikažite se hiljadama potencijalnih klijenata.",
      details: [
        "Istraživanje i analiza konkurencije",
        "Upravljanje Google Ads kampanjama",
        "Facebook i Instagram oglašavanje",
        "Optimizacija kampanja za maksimalnu ROI",
        "A/B testiranje i analiza performansi",
        "Detaljni mesečni izveštaji"
      ]
    },
    2: {
      title: "Moderan dizajn.",
      icon: TrendingUp,
      fullDesc: "Vizuelni identitet koji te izdvaja od konkurencije.",
      details: [
        "Logotip i brend identitet",
        "Web i grafički dizajn",
        "Prototipovanje i UX/UI dizajn",
        "Materijal za marketing",
        "Dizajn za društvene mreže",
        "Branding konsultacije"
      ]
    }
  };

  const packages = [
    {
      name: "FyLand START",
      description: "Za male biznise i početnike",
      icon: Star,
      badge: "Popularan",
      features: [
        "Upravljanje društvenim mrežama (Instagram + Facebook)",
        "8 objava mesečno (postovi + storiji)",
        "Osnovni dizajn vizuala",
        "Pisanje opisa (copywriting)",
        "Osnovna optimizacija profila",
        "Odgovaranje na poruke",
        "Mesečni izveštaj (osnovna statistika)"
      ],
      goal: "Vidljivost, profesionalan izgled, prisustvo na mrežama",
      image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
      color: "from-blue-500/10 to-cyan-500/10"
    },
    {
      name: "FyLand STANDARD",
      description: "Za firme koje žele rast",
      icon: Flame,
      badge: "Preporučeno",
      featured: true,
      features: [
        "Sve iz START paketa, plus:",
        "Upravljanje društvenim mrežama (Instagram + Facebook + TikTok)",
        "12-16 objava mesečno",
        "Napredni dizajn (custom vizuali, animirani storiji)",
        "Strategija sadržaja",
        "Aktivno odgovaranje na poruke",
        "Osnovno online reklamiranje (Meta Ads)",
        "Jednostavan web sajt / landing page",
        "Detaljniji mesečni izveštaj"
      ],
      goal: "Više klijenata, bolji imidž, stabilan rast",
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
      color: "from-cyan-500/20 to-blue-500/20"
    },
    {
      name: "FyLand PREMIUM",
      description: "Za ozbiljne firme",
      icon: Crown,
      badge: "Vrhunac",
      features: [
        "Sve iz STANDARD paketa, plus:",
        "Potpuno upravljanje društvenim mrežama",
        "20+ objava mesečno (postovi, storiji, reels/video)",
        "Profesionalni brending i vizuelni identitet",
        "Kompletna web sajna izrada",
        "Napredno online reklamiranje (Meta + Google Ads)",
        "Automatizacija poruka (AI / auto-odgovori)",
        "Upravljanje online reputacijom",
        "Redizajn enterijerskih cenovnika",
        "Detaljna analitika i KPI-jevi",
        "Prioritetna podrška"
      ],
      goal: "Maksimalan rast, profesionalan nastup i skaliranje biznisa",
      image: "https://images.pexels.com/photos/3182814/pexels-photo-3182814.jpeg?auto=compress&cs=tinysrgb&w=800",
      color: "from-amber-500/10 to-orange-500/10"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-observe]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };


  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 border-b border-cyan-500/20 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-widest flex items-center gap-2 group cursor-pointer" onClick={() => scrollToSection('home')}>
            <Rocket className="w-6 h-6 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">FyLand</span>
          </div>

          <div className="hidden md:flex gap-8">
            {[
              { label: 'Početak', id: 'home' },
              { label: 'Usluge', id: 'services' },
              { label: 'Naša Misija', id: 'mission' },
              { label: 'Paketi', id: 'packages' },
              { label: 'Kontakt', id: 'contact' }
            ].map((item, i) => (
              <button key={i} onClick={() => scrollToSection(item.id)} className="text-sm font-medium hover:text-cyan-400 transition-colors duration-300 relative group">
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          <div className="hidden md:flex gap-4 items-center">
            {session ? (
              <>
                <span className="text-sm text-gray-400">{session.user.email}</span>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Odjava
                </button>
              </>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 text-sm"
              >
                Prijava
              </button>
            )}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-cyan-400 text-2xl hover:text-blue-400 transition">
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-black/95 border-t border-cyan-500/20 p-4 space-y-2">
            {[
              { label: 'Početak', id: 'home' },
              { label: 'Usluge', id: 'services' },
              { label: 'Naša Misija', id: 'mission' },
              { label: 'Paketi', id: 'packages' },
              { label: 'Kontakt', id: 'contact' }
            ].map((item, i) => (
              <button key={i} onClick={() => scrollToSection(item.id)} className="block w-full text-left px-4 py-2 hover:text-cyan-400 transition-colors">
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-b border-cyan-400/30 overflow-hidden">
        <div className="animate-scroll whitespace-nowrap py-3 text-lg font-semibold text-cyan-300">
          <span className="inline-block mr-8">NE PROPUSTITE SPECIJALNU PONUDU • 14 DANA PROBNOG PERIODA • BESPLATNA KONSULTACIJA •</span>
          <span className="inline-block mr-8">NE PROPUSTITE SPECIJALNU PONUDU • 14 DANA PROBNOG PERIODA • BESPLATNA KONSULTACIJA •</span>
        </div>
      </div>

      <section id="home" className="relative min-h-screen pt-40 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-8 left-20 w-80 h-80 bg-cyan-600/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-8">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-75 animate-pulse"></div>
              <div className="relative bg-black px-8 py-4 rounded-full border-2 border-cyan-400">
                <p className="text-2xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">NE PROPUSTITE SPECIJALNU PONUDU!</p>
              </div>
            </div>
            <p className="text-xl text-cyan-300 mt-4 font-semibold">14 DANA BESPLATNOG PROBNOG PERIODA</p>
          </div>

          <h1 className="text-7xl md:text-8xl font-black mb-8 tracking-tighter leading-tight animate-fade-in">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Bez jakog marketinga</span>
            <br />
            <span className="text-white">nema prometa.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed font-light max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Transformiši svoj biznis sa digitalnim-marketingom. Uverite se u kvalitet. FyLand.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <button onClick={() => scrollToSection('contact')} className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 group">
              Počni sada
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scrollToSection('about')} className="px-8 py-4 border-2 border-cyan-400/50 rounded-lg font-semibold hover:border-cyan-400 hover:bg-cyan-400/5 transition-all duration-300">
              Saznaj više
            </button>
          </div>

          <div className="mt-24 animate-bounce">
            <svg className="w-6 h-6 mx-auto text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      <section id="about" data-observe className={`relative py-32 px-4 max-w-7xl mx-auto transition-opacity duration-1000 ${inView.about ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: inView.about ? '0s' : '0s' }}>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="transform translate-y-0 md:-translate-x-10" style={{ opacity: inView.about ? 1 : 0, transform: inView.about ? 'translateY(0) translateX(0)' : 'translateY(20px) translateX(-20px)', transition: 'all 0.8s ease-out' }}>
            <div className="mb-2 inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-400/30 rounded-full">
              <p className="text-xs font-semibold text-cyan-400">O NAMA</p>
            </div>
            <h2 className="text-6xl font-black mb-8 tracking-tight">KO SMO MI?</h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-12 font-light">
              FyLand je digitalna marketing agencija koja pomaže biznisima da se istaknu online, privuku nove klijente i povećaju prodaju kroz profesionalno vođenje digitalnog-marketinga.
            </p>
            <div className="space-y-6">
              {[
                { icon: TrendingUp, title: "Dokazani rezultati", desc: "Povećaj prodaju do 300% sa našom strategijom" },
                { icon: Eye, title: "Vidljivost", desc: "Tvoj biznis na očima hiljada potencijalnih klijenta" },
                { icon: Zap, title: "Brz početak", desc: "Vidljivi rezultati u prvim nedeljama" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1 group-hover:rotate-12 transition-transform" />
                  <div>
                    <h3 className="font-semibold mb-1 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ opacity: inView.about ? 1 : 0, transform: inView.about ? 'translateY(0) translateX(0)' : 'translateY(20px) translateX(20px)', transition: 'all 0.8s ease-out 0.2s' }}>
            <img src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Team" className="rounded-lg shadow-2xl border border-cyan-400/20 w-full h-full object-cover hover:border-cyan-400/50 transition-all duration-300" />
          </div>
        </div>
      </section>

      <section id="services" data-observe className="relative py-32 px-4 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent border-y border-cyan-500/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20" style={{ opacity: inView.services ? 1 : 0, transform: inView.services ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}>
            <div className="mb-4 inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-400/30 rounded-full">
              <p className="text-xs font-semibold text-cyan-400">USLUGE</p>
            </div>
            <h2 className="text-6xl font-black tracking-tight">Naše usluge</h2>
            <p className="text-gray-400 mt-4 text-lg">Detaljno razumevanje šta vašem biznisu treba</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(services).map(([idx, service]) => (
              <button
                key={idx}
                onClick={() => setSelectedService(idx)}
                className="group p-8 rounded-xl border border-cyan-400/20 hover:border-cyan-400/60 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 hover:from-cyan-500/10 hover:to-blue-500/10 transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 text-left"
                style={{ opacity: inView.services ? 1 : 0, transform: inView.services ? 'translateY(0)' : 'translateY(20px)', transition: `all 0.8s ease-out ${0.1 * idx}s` }}
              >
                <service.icon className="w-12 h-12 text-cyan-400 mb-4 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.fullDesc}</p>
                <div className="mt-4 inline-flex items-center text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-semibold">Saznaj više</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedService !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-400/30 rounded-2xl max-w-2xl w-full max-h-96 overflow-y-auto p-8 relative">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-cyan-400 transition"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              {selectedService !== null && services[selectedService].icon && createElement(services[selectedService].icon, { className: "w-10 h-10 text-cyan-400" })}
              <h3 className="text-3xl font-bold">{selectedService !== null ? services[selectedService].title : ''}</h3>
            </div>

            <p className="text-gray-400 mb-6 text-lg">{services[selectedService].fullDesc}</p>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-cyan-400 mb-4">Šta je uključeno:</p>
              {services[selectedService].details.map((detail, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">{detail}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setSelectedService(null);
                scrollToSection('contact');
              }}
              className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Zainteresovan sam
            </button>
          </div>
        </div>
      )}

      <section id="stats" data-observe className="relative py-24 px-4 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-cyan-500/10 border-y border-cyan-400/20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '300+', label: 'Zadovoljnih klijenata', icon: Target },
              { number: '2M+', label: 'Impresije mesečno', icon: Eye },
              { number: '150%', label: 'Prosečan rast', icon: TrendingUp }
            ].map((stat, i) => (
              <div key={i} className="text-center group hover:scale-105 transition-transform duration-300" style={{ opacity: inView.stats ? 1 : 0, transform: inView.stats ? 'translateY(0)' : 'translateY(20px)', transition: `all 0.8s ease-out ${0.1 * i}s` }}>
                <div className="mb-4 inline-block p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">{stat.number}</p>
                <p className="text-gray-300 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mission" data-observe className="relative py-32 px-4 border-b border-blue-500/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/5 rounded-full filter blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-cyan-500/5 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div style={{ opacity: inView.mission ? 1 : 0, transform: inView.mission ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}>
              <div className="mb-4 inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 rounded-full">
                <p className="text-sm font-semibold text-cyan-300">NAŠA MISIJA</p>
              </div>
              <h2 className="text-5xl font-black tracking-tight mb-6">Transformišemo biznise kroz digitalni-marketing</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Verujemo da svaki biznis, bez obzira na veličinu, zaslužuje profesionalan digitalni pristup.
              </p>
              <p className="text-gray-400 text-base leading-relaxed mb-6">
                Naša misija je da vaš biznis podignemo na najviši nivo i iskoristimo njegov maksimalni potencijal. Fokusirani smo na stvaranje merljivih rezultata - više vidljivosti, više klijenata, i dugoročan rast.
              </p>
              <p className="text-gray-400 text-base leading-relaxed">
                Sa svakim klijentom sarađujemo kao sa  partnerom, a ne samo kao izvršiocem, jer vaš uspeh je naš uspeh.
              </p>
            </div>

            <div style={{ opacity: inView.mission ? 1 : 0, transform: inView.mission ? 'translateY(0) translateX(0)' : 'translateY(20px) translateX(20px)', transition: 'all 0.8s ease-out 0.2s' }} className="relative group">
              <img src="https://images.pexels.com/photos/3184654/pexels-photo-3184654.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Mission" className="rounded-2xl shadow-2xl border border-cyan-400/20 w-full h-full object-cover hover:border-cyan-400/50 transition-all duration-300 group-hover:shadow-cyan-500/20" />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="packages" data-observe className="relative py-32 px-4 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent border-y border-blue-500/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20" style={{ opacity: inView.packages ? 1 : 0, transform: inView.packages ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}>
            <div className="mb-4 inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-400/30 rounded-full">
              <p className="text-xs font-semibold text-cyan-400">PAKETI</p>
            </div>
            <h2 className="text-6xl font-black tracking-tight mb-4">Izaberite paket koji vam odgovara</h2>
            <p className="text-gray-400 text-lg">Svi paketi se mogu prilagoditi vašim potrebama</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
            {packages.map((pkg, idx) => {
              const isMiddle = idx === 1;
              return (
                <div
                  key={idx}
                  className={`group relative rounded-2xl overflow-hidden transition-all duration-500 ${
                    isMiddle ? 'md:scale-105 md:z-10' : 'hover:scale-105'
                  }`}
                  style={{
                    opacity: inView.packages ? 1 : 0,
                    transform: inView.packages
                      ? 'translateY(0)'
                      : 'translateY(30px)',
                    transition: `all 0.8s ease-out ${0.15 * idx}s`,
                  }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${pkg.color} border border-cyan-400/20 rounded-2xl`}></div>
                  {pkg.featured && (
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-2 rounded-full shadow-lg shadow-cyan-500/50">
                        <p className="text-xs font-bold text-white">{pkg.badge}</p>
                      </div>
                    </div>
                  )}
                  {!pkg.featured && (
                    <div className="absolute top-4 right-4 z-20">
                      <div className="flex items-center gap-1 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-400/30">
                        <pkg.icon className="w-4 h-4 text-cyan-400" />
                        <p className="text-xs font-semibold text-cyan-400">{pkg.badge}</p>
                      </div>
                    </div>
                  )}

                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="absolute inset-0 w-full h-40 object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  />

                  <div className="relative z-10 p-8 h-full flex flex-col">
                    <div className="mb-6">
                      <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        {createElement(pkg.icon, { className: 'w-7 h-7 text-white' })}
                      </div>
                      <h3 className="text-2xl font-black mb-2 group-hover:text-cyan-300 transition-colors">
                        {pkg.name}
                      </h3>
                      <p className="text-gray-400 text-sm">{pkg.description}</p>
                    </div>

                    <div className="flex-1 space-y-3 mb-6 max-h-64 overflow-y-auto">
                      {pkg.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                            feature.includes('Sve iz')
                              ? 'bg-gray-500'
                              : 'bg-cyan-400'
                          }`}></div>
                          <p className={`text-sm leading-relaxed ${
                            feature.includes('Sve iz')
                              ? 'text-gray-500 font-semibold'
                              : 'text-gray-300'
                          }`}>
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 pt-6 border-t border-cyan-400/20">
                      <div className="text-center">
                        <p className="text-xs text-gray-500 mb-2">CILJ</p>
                        <p className="text-sm font-semibold text-gray-300 italic">
                          "{pkg.goal}"
                        </p>
                      </div>

                      <button
                        onClick={() => scrollToSection('contact')}
                        className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                          pkg.featured
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70'
                            : 'bg-gray-900/50 border border-cyan-400/50 text-cyan-400 hover:bg-gray-900 hover:border-cyan-400'
                        }`}
                      >
                        DOGOVOR
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" data-observe className="relative py-32 px-4 max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 border border-cyan-400/30 rounded-3xl p-12 md:p-16" style={{ opacity: inView.contact ? 1 : 0, transform: inView.contact ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.8s ease-out' }}>
          <div className="mb-6 inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-400/30 rounded-full">
            <p className="text-xs font-semibold text-cyan-400">KONTAKT</p>
          </div>
          <h2 className="text-6xl font-black mb-6 tracking-tight">Spreman za promenu?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl font-light">
            Kontaktiraj nas i saznaj kako FyLand može da odvede tvoj biznis na sledeći nivo.
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <ContactForm onAuthRequired={() => setAuthModalOpen(true)} />
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-sm font-semibold text-cyan-400 mb-4">DIREKTNI KONTAKT</p>
                <div className="space-y-4">
                  {[
                    { label: 'EMAIL', value: 'fyland.agency@gmail.com' },
                    { label: 'TELEFON', value: '+381 64 123 4567' },
                    { label: 'LOKACIJA', value: 'Beograd, Srbija' }
                  ].map((item, i) => (
                    <div key={i} className="p-4 border border-cyan-400/20 rounded-lg hover:border-cyan-400/50 hover:bg-cyan-500/5 transition-all duration-300">
                      <p className="text-xs font-semibold text-cyan-400 mb-1">{item.label}</p>
                      <p className="font-semibold text-gray-200">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-cyan-400 mb-4">RADNO VREME</p>
                <div className="p-4 border border-cyan-400/20 rounded-lg bg-cyan-500/5">
                  <p className="text-gray-300">Ponedeljak - Petak</p>
                  <p className="font-semibold text-cyan-300">09:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>

          {!session && (
            <div className="p-4 bg-blue-500/10 border border-blue-400/30 rounded-lg text-center">
              <p className="text-blue-300 text-sm mb-3">Morate biti prijavljeni da pošaljete poruku</p>
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-sm"
              >
                Prijavite se ili se registrujte
              </button>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-cyan-400/10 py-12 px-4 text-center text-gray-500 bg-gradient-to-b from-transparent to-cyan-500/5">
        <p>&copy; 2025 FyLand. Sva prava zadržava.</p>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-in:nth-child(1) {
          animation-delay: 0s;
        }
        .animate-fade-in:nth-child(2) {
          animation-delay: 0.2s;
        }
        .animate-fade-in:nth-child(3) {
          animation-delay: 0.4s;
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
