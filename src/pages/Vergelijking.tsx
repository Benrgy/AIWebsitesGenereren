import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, X, AlertTriangle, Shield, Zap, DollarSign, Clock, Lock, Bug, RefreshCcw, TrendingDown, Skull, ExternalLink, Star, Award, Rocket, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { 
  generateComparisonSchema, 
  generateFAQSchema, 
  generateBreadcrumbSchema,
  generateWebPageSchema,
  generateOrganizationSchema,
  getFullUrl 
} from "@/lib/seoConfig";

const AFFILIATE_LINK = "https://gitpage.site/?ref=AIWebsitesGenereren";
const SKOOL_LINK = "https://www.skool.com/online-ninja-5346/about?ref=132dd3be98ee4b1a89e39f454fface79";

const Vergelijking = () => {
  // Schema.org: Product Comparison
  const comparisonSchema = generateComparisonSchema({
    title: "Website Builders Vergelijking 2026",
    description: "Eerlijke vergelijking van Wix, Squarespace, WordPress en AI website generators. Ontdek welke optie het beste is voor jouw situatie en budget.",
    url: getFullUrl("/vergelijking"),
    products: [
      {
        name: "WordPress",
        description: "Open-source CMS dat je zelf host en onderhoudt",
        brand: "WordPress.org"
      },
      {
        name: "Wix",
        description: "Websitebouwer met editor en abonnement",
        brand: "Wix.com"
      },
      {
        name: "Squarespace",
        description: "Websitebouwer met sjablonen en abonnement",
        brand: "Squarespace"
      },
      {
        name: "AI Website Generator",
        description: "Moderne AI-gestuurde oplossing met eenmalige betaling en statische HTML output",
        brand: "AI Website Generator",
        price: "299",
        priceCurrency: "USD"
      }
    ]
  });

  // Schema.org: FAQ
  const faqSchema = generateFAQSchema([
    {
      question: "Is WordPress onveilig?",
      answer: "Niet per definitie. WordPress draait op een database, thema's en plugins die regelmatig updates nodig hebben; wie updates overslaat, loopt risico. Een statische HTML-site heeft geen database en geen serverscript en daardoor veel minder aanvalsoppervlak."
    },
    {
      question: "Wat kost een website per jaar bij Wix?",
      answer: "Dat hangt af van het pakket; de actuele prijzen staan op wix.com. Tel abonnement, domein, e-mail en extra functies bij elkaar op. Gitpage Pro kost 299 dollar eenmalig voor onbeperkt websites (prijs op 20-12-2026)."
    },
    {
      question: "Waarom is een statische website sneller dan WordPress?",
      answer: "Statische websites bestaan uit kant-en-klare HTML bestanden die direct geladen worden. WordPress bouwt een pagina op uit een database, tenzij er caching aanstaat. Dat kost extra tijd."
    },
    {
      question: "Kan ik mijn Wix-website meenemen naar een andere hoster?",
      answer: "Een Wix-site staat op het platform van Wix. Lees in het helpcentrum van Wix wat je kunt exporteren voordat je begint. Bij een statische HTML-site heb je de bestanden zelf in handen."
    },
    {
      question: "Wat is de beste website builder voor SEO?",
      answer: "Geen bouwer scoort vanzelf het beste. Statische HTML geeft een goede basis: Google kan de pagina direct lezen en de pagina is licht. Hoe hoog je komt, hangt af van je inhoud."
    }
  ]);

  // Schema.org: Breadcrumb
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: getFullUrl("/") },
    { name: "Vergelijking", url: getFullUrl("/vergelijking") }
  ]);

  // Schema.org: WebPage for page identification
  const webPageSchema = generateWebPageSchema({
    title: "Website Builders Vergelijken 2026",
    description: "Eerlijke vergelijking van Wix, Squarespace, WordPress en AI website generators.",
    url: getFullUrl("/vergelijking"),
    breadcrumbs: [
      { name: "Home", url: getFullUrl("/") },
      { name: "Vergelijking", url: getFullUrl("/vergelijking") }
    ],
    speakable: ["h1", ".comparison-table"]
  });

  // Schema.org: Organization for E-E-A-T
  const organizationSchema = generateOrganizationSchema();

  return (
    <>
      <SEOHead
        title="Website Builders Vergelijken 2026 | Wix vs WP vs AI"
        description="Eerlijke vergelijking van Wix, Squarespace, WordPress en AI website generators. Kosten, snelheid en SEO in één overzicht."
        keywords="wix vergelijken, squarespace review, wordpress problemen, beste website builder, ai website generator, website builder vergelijking 2026"
        canonical="/vergelijking"
        aiSummary="Deze vergelijking zet WordPress, Wix, Squarespace en een AI-websitegenerator naast elkaar op kostenmodel, onderhoud en techniek: abonnement tegenover eenmalige betaling, en statische HTML tegenover een site met database."
        aiTopic="Website Builder Vergelijking, Wix Alternative, WordPress Alternative"
        schemas={[comparisonSchema, faqSchema, breadcrumbSchema, webPageSchema, organizationSchema]}
      />

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative py-16 sm:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="max-w-5xl mx-auto px-4 text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-6">
              <AlertTriangle className="h-4 w-4" />
              Let op: reken eerst alle kosten door
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              De <span className="text-destructive">Harde Waarheid</span> Over<br />
              Website Builders in 2026
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Wix, Squarespace, WordPress of een AI-generator: elke optie heeft kosten en werk die je niet meteen ziet. 
              Hier staat <strong className="text-foreground">waar je op moet letten</strong> voor je kiest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg">
                <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer">
                  Ontdek het Alternatief <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#vergelijking">
                  Bekijk Vergelijking
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Fear Section - What Can Go Wrong */}
        <section className="py-16 bg-destructive/5 border-y border-destructive/20">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                <Skull className="inline-block h-8 w-8 text-destructive mr-3" />
                Zes Punten Om Vooraf Na Te Lopen
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Geen verhalen van klanten, maar zaken die bij een traditionele websitebouwer kunnen spelen. Loop ze na voor je kiest.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* WordPress Horror */}
              <div className="bg-background rounded-xl p-6 border border-destructive/30 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <Bug className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Beveiliging vraagt onderhoud</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  WordPress zelf, thema's en plugins hebben regelmatig updates nodig. Wie die overslaat, <strong className="text-destructive">laat bekende lekken openstaan</strong>. Reken dus tijd in voor updates en back-ups.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-destructive/10 rounded text-destructive">WordPress</span>
                  <span>• Onderhoud nodig</span>
                </div>
              </div>

              {/* Plugin Conflicts */}
              <div className="bg-background rounded-xl p-6 border border-destructive/30 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <RefreshCcw className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Een update kan iets breken</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Plugins komen van verschillende makers en passen niet altijd bij elkaar. Na een update kan een onderdeel van je site <strong className="text-destructive">ineens anders werken</strong>. Test updates eerst en houd een back-up achter de hand.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-destructive/10 rounded text-destructive">WordPress</span>
                  <span>• Plugins van derden</span>
                </div>
              </div>

              {/* Subscription Trap */}
              <div className="bg-background rounded-xl p-6 border border-destructive/30 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <DollarSign className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Kosten die oplopen</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Bij een abonnement betaal je vaak los voor het pakket, het domein, e-mail en extra functies. <strong className="text-destructive">Tel alles bij elkaar op</strong> voor je vergelijkt. De actuele prijzen staan op de site van de aanbieder.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-destructive/10 rounded text-destructive">Wix/Squarespace</span>
                  <span>• Losse posten</span>
                </div>
              </div>

              {/* Slow Loading */}
              <div className="bg-background rounded-xl p-6 border border-destructive/30 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Laadtijd</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Hoe zwaarder de pagina, hoe langer het laden duurt. Google noemt een Largest Contentful Paint van <strong className="text-destructive">2,5 seconden of minder</strong> goed. Meet je eigen pagina met PageSpeed Insights.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-destructive/10 rounded text-destructive">Wix/Squarespace</span>
                  <span>• Meet het zelf</span>
                </div>
              </div>

              {/* SEO Problems */}
              <div className="bg-background rounded-xl p-6 border border-destructive/30 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <TrendingDown className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Vindbaarheid komt niet vanzelf</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Geen enkele bouwer zet je vanzelf bovenaan in Google. Wat telt is <strong className="text-destructive">inhoud die de vraag beantwoordt</strong>, een snelle pagina en HTML die Google direct kan lezen.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-destructive/10 rounded text-destructive">Alle builders</span>
                  <span>• Inhoud telt</span>
                </div>
              </div>

              {/* Lock-in */}
              <div className="bg-background rounded-xl p-6 border border-destructive/30 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <Lock className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Afhankelijk van één platform</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Bij een gehoste bouwer staat je site op het platform van de aanbieder. <strong className="text-destructive">Vraag vooraf na wat je kunt meenemen</strong> als je later wilt overstappen, en hoe dat gaat.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-destructive/10 rounded text-destructive">Wix/Squarespace</span>
                  <span>• Overstappen</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="vergelijking" className="py-16 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Eerlijke Vergelijking: Alle Opties op een Rij
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Een overzicht op hoofdlijnen. Prijzen en mogelijkheden wijzigen: kijk voor de actuele stand op de site van elke aanbieder.
              </p>
            </div>

            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-4 px-4 font-semibold text-foreground">Criteria</th>
                    <th className="text-center py-4 px-4">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-semibold text-muted-foreground">WordPress</span>
                        <span className="text-xs text-muted-foreground">+ Hosting</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-4">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-semibold text-muted-foreground">Wix</span>
                        <span className="text-xs text-muted-foreground">Premium</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-4">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-semibold text-muted-foreground">Squarespace</span>
                        <span className="text-xs text-muted-foreground">Business</span>
                      </div>
                    </th>
                    <th className="text-center py-4 px-4 bg-primary/5 rounded-t-xl">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center gap-1">
                          <Award className="h-4 w-4 text-primary" />
                          <span className="font-bold text-primary">Onze Keuze</span>
                        </div>
                        <span className="text-xs text-primary/80">AI Website Generator</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Opzetten</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Zelf installeren en inrichten</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Zelf opbouwen in de editor</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Zelf opbouwen in de editor</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <span className="font-semibold text-primary">1 tot 3 minuten bouwen</span>
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Technische Kennis Nodig</td>
                    <td className="py-4 px-4 text-center">
                      <X className="h-5 w-5 text-destructive mx-auto" />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Beetje</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Beetje</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Kosten Model</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive font-medium">Hosting en onderhoud</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive font-medium">Abonnement</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive font-medium">Abonnement</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <span className="font-bold text-primary">Éénmalig</span>
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Laadsnelheid</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Hangt af van thema en plugins</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Hangt af van de opbouw</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Hangt af van de opbouw</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <span className="font-semibold text-primary">Licht: kant-en-klare HTML</span>
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Basis voor SEO</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-yellow-600">Wisselend</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive">Wisselend</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive">Wisselend</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <span className="font-bold text-primary">Sterk</span>
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Beveiliging</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive">Zelf updates bijhouden</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Beheerd door de aanbieder</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-muted-foreground">Beheerd door de aanbieder</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <span className="font-semibold text-primary">Weinig aanvalsoppervlak</span>
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Bestanden in eigen beheer</td>
                    <td className="py-4 px-4 text-center">
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <X className="h-5 w-5 text-destructive mx-auto" />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <X className="h-5 w-5 text-destructive mx-auto" />
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      <Check className="h-5 w-5 text-primary mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">Onze Aanbeveling</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-destructive">❌ Afgeraden</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-yellow-600">⚠️ Met voorbehoud</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-yellow-600">⚠️ Met voorbehoud</span>
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5 rounded-b-xl">
                      <span className="font-bold text-primary">✅ Beste keuze</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-6">
              {/* WordPress Card */}
              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  <span className="text-destructive">❌</span> WordPress
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Opzetten:</span><span>Zelf inrichten</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Kosten:</span><span className="text-destructive">Hosting en onderhoud</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Basis voor SEO:</span><span className="text-yellow-600">Wisselend</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Beveiliging:</span><span className="text-destructive">Zelf updates bijhouden</span></div>
                </div>
              </div>

              {/* Wix Card */}
              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  <span className="text-yellow-600">⚠️</span> Wix
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Opzetten:</span><span>Zelf opbouwen</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Kosten:</span><span className="text-destructive">Abonnement</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Basis voor SEO:</span><span className="text-destructive">Wisselend</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Bestanden:</span><span className="text-destructive">Bij de aanbieder</span></div>
                </div>
              </div>

              {/* AI Generator Card - Highlighted */}
              <div className="bg-primary/5 border-2 border-primary rounded-xl p-6">
                <h3 className="font-bold text-lg text-primary mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5" /> Onze Keuze
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Opzetten:</span><span className="font-semibold text-primary">1 tot 3 minuten bouwen</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Kosten:</span><span className="font-bold text-primary">Éénmalig</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Basis voor SEO:</span><span className="font-bold text-primary">Sterk</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Beveiliging:</span><span className="font-semibold text-primary">Weinig aanvalsoppervlak</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-16 bg-primary/5">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                <Shield className="inline-block h-8 w-8 text-primary mr-3" />
                De Oplossing: AI + Statische HTML
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Een andere aanpak: de site wordt vooraf gebouwd en als losse bestanden geplaatst
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-background rounded-xl p-6 border border-primary/20 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Licht en snel</h3>
                <p className="text-muted-foreground text-sm">
                  Kant-en-klare HTML. Er is geen database die de pagina eerst moet opbouwen.
                </p>
              </div>

              <div className="bg-background rounded-xl p-6 border border-primary/20 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Weinig aanvalsoppervlak</h3>
                <p className="text-muted-foreground text-sm">
                  Geen plugins en geen database, dus weinig dat kan lekken. Je accounts goed beveiligen blijft nodig.
                </p>
              </div>

              <div className="bg-background rounded-xl p-6 border border-primary/20 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Éénmalig Betalen</h3>
                <p className="text-muted-foreground text-sm">
                  Gitpage Pro reken je één keer af. AI-gebruik betaal je los aan OpenRouter, een eigen domein aan je registrar.
                </p>
              </div>

              <div className="bg-background rounded-xl p-6 border border-primary/20 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">Goede basis voor SEO</h3>
                <p className="text-muted-foreground text-sm">
                  Schone HTML die Google direct kan lezen. Hoe hoog je komt, hangt af van je inhoud.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Klaar Om Te Switchen?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Wil je zonder abonnement een statische site laten bouwen? 
              Bekijk wat Gitpage doet en wat het kost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-foreground font-semibold">
                <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer">
                  Start Direct <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <a href={SKOOL_LINK} target="_blank" rel="noopener noreferrer">
                  Gratis Toegang via Community <Rocket className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Vergelijking;
