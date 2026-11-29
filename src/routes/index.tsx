import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Mail, Phone, MapPin } from "lucide-react";
const hero = { url: "/images/relax-hero.jpeg" };
const ext1 = { url: "/images/IMG_0915.jpeg" };
const ext2 = { url: "/images/IMG_0914.jpeg" };
const ext3 = { url: "/images/IMG_0916.jpeg" };
const ext4 = { url: "/images/IMG_0917.jpeg" };
const ext5 = { url: "/images/IMG_0919.jpeg" };
const ext6 = { url: "/images/IMG_0918.jpeg" };
const ext7 = { url: "/images/IMG_0921.jpeg" };
const ext8 = { url: "/images/IMG_0920.jpeg" };
const ext9 = { url: "/images/IMG_0923.jpeg" };
const bath1 = { url: "/images/IMG_0900.jpeg" };
const bath2 = { url: "/images/IMG_0901.jpeg" };
const bath3 = { url: "/images/IMG_0905.jpeg" };
const bath4 = { url: "/images/IMG_0904.jpeg" };
const bath5 = { url: "/images/IMG_0906.jpeg" };
const bath6 = { url: "/images/IMG_0902.jpeg" };
const terrace1 = { url: "/images/IMG_0910.jpeg" };
const terrace2 = { url: "/images/IMG_0912.jpeg" };
const terrace3 = { url: "/images/IMG_0913.jpeg" };
const terrace4 = { url: "/images/IMG_0907.jpeg" };
const terrace5 = { url: "/images/IMG_0909.jpeg" };
const kitchen1 = { url: "/images/IMG_0894.jpeg" };
const kitchen2 = { url: "/images/IMG_0895.jpeg" };
const kitchen3 = { url: "/images/IMG_0896.jpeg" };
const kitchen4 = { url: "/images/IMG_0897.jpeg" };
const kitchen5 = { url: "/images/IMG_0898.jpeg" };
const kitchen6 = { url: "/images/IMG_0899.jpeg" };
const living1 = { url: "/images/IMG_0890.jpeg" };
const living2 = { url: "/images/IMG_0891.jpeg" };
const living3 = { url: "/images/IMG_0892.jpeg" };
const living4 = { url: "/images/IMG_0893.jpeg" };
const living5 = { url: "/images/IMG_0889.jpeg" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Apartmán Nika | Ubytování Vrbno pod Pradědem – Jeseníky" },
      { name: "description", content: "Apartmán Nika ve Vrbně pod Pradědem – ubytování v Jeseníkách pro max 4 osoby. Terasa, Wi-Fi, parkování, blízko Pradědu, Karlovy Studánky a Kopřivné." },
      { name: "keywords", content: "apartmán Nika, apartmán Vrbno, apartmán Vrbno pod Pradědem, ubytování Vrbno pod Pradědem, ubytování Jeseníky, apartmán Praděd, ubytování Karlova Studánka, Kopřivná ubytování" },
      { name: "google-site-verification", content: "6Wdn9ThR4j1yKI-8GyoxPFnu3K0WVXl6vjaqgZ4OZlw" },
      { property: "og:title", content: "Apartmán Nika | Ubytování Vrbno pod Pradědem" },
      { property: "og:description", content: "Útulný apartmán pro max 4 osoby ve Vrbně pod Pradědem v Jeseníkách." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nika-apartman.vrbno.workers.dev/" },
      { property: "og:locale", content: "cs_CZ" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://nika-apartman.vrbno.workers.dev/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Apartmán Nika",
          description: "Apartmán pro max 4 osoby ve Vrbně pod Pradědem v Jeseníkách.",
          url: "https://vrbno-apartment-retreat.lovable.app/",
          image: "https://vrbno-apartment-retreat.lovable.app/images/relax-hero.jpeg",
          telephone: "+420603307568",
          email: "barinovamonika35@seznam.cz",
          priceRange: "1 800 – 5 000 Kč / noc",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Žižkova 134",
            addressLocality: "Vrbno pod Pradědem",
            postalCode: "793 26",
            addressCountry: "CZ",
          },
          amenityFeature: ["Wi-Fi", "Soukromé parkoviště", "Terasa", "Kuchyně"].map((n) => ({ "@type": "LocationFeatureSpecification", name: n, value: true })),
        }),
      },
    ],
  }),
  component: Index,
});

const sections = [
  {
    title: "Obývací pokoj s postelí",
    photos: [hero.url, living1.url, living2.url, living5.url, living4.url, living3.url],
    items: ["Manželská postel", "Rozkládací pohovka", "Jídelní stůl"],
  },
  {
    title: "Kuchyně",
    photos: [kitchen1.url, kitchen2.url, kitchen3.url, kitchen4.url, kitchen5.url, kitchen6.url],
    items: ["Myčka nádobí", "Varná deska", "Mikrovlnná trouba"],
  },
  { title: "Koupelna", photos: [bath1.url, bath2.url, bath3.url, bath4.url, bath5.url, bath6.url], items: ["Prostorný sprchový kout", "Toaleta", "Pračka"] },
  { title: "Terasa a vchod", photos: [terrace1.url, terrace2.url, terrace3.url, terrace4.url, terrace5.url], items: ["Posezení", "Výhled na hory", "Lednice s mrazákem", "Úložný prostor"] },
  { title: "Exteriér a okolí", photos: [ext2, ext1, ext3, ext4, ext5, ext6, ext7, ext8, ext9].map((p) => p.url), items: ["Soukromé parkoviště", "Uzamykatelná kóje"] },
];

const nearby = [
  { km: "11 km", name: "Karlova Studánka", note: "lázně" },
  { km: "17 km", name: "Kopřivná", note: "lyžařský areál" },
  { km: "19 km", name: "Praděd", note: "nejvyšší hora Moravy" },
  { km: "60 km", name: "Termály Velké Losiny", note: "cca hodina autem" },
];




const prices = [
  { season: "Léto", price: "1 800 Kč" },
  { season: "Zima", price: "1 800 Kč" },
  { season: "Silvestr", price: "5 000 Kč" },
];

function Gallery({ photos, title }: { photos: string[]; title: string }) {
  const [i, setI] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const go = (d: number) => setI((i + d + photos.length) % photos.length);
  return (
    <div>
      <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-muted">
        <img
          key={photos[i]}
          src={photos[i]}
          alt={`${title} – foto ${i + 1}`}
          className={`h-full w-full ${portrait ? "object-contain" : "object-cover"}`}
          loading="lazy"
          onLoad={(e) => {
            const img = e.currentTarget;
            setPortrait(img.naturalHeight > img.naturalWidth);
          }}
        />
        <button aria-label="Předchozí" onClick={() => go(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-overlay p-2 text-on-overlay">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button aria-label="Další" onClick={() => go(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-overlay p-2 text-on-overlay">
          <ChevronRight className="h-5 w-5" />
        </button>
        <span className="absolute bottom-3 right-3 rounded-full bg-overlay px-3 py-1 text-xs text-on-overlay">{i + 1} / {photos.length}</span>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {photos.map((p, k) => (
          <button key={k} onClick={() => setI(k)} className={`h-14 w-20 shrink-0 overflow-hidden rounded-sm border-2 ${k === i ? "border-primary" : "border-transparent opacity-60"}`}>
            <img src={p} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <main>
      <section className="relative h-[85vh] min-h-[480px]">
        <img src={hero.url} alt="Apartmán Nika" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-overlay to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-end pb-16 text-center text-on-overlay">
          <h1 className="text-5xl md:text-7xl">Apartmán Nika</h1>
          <p className="mt-3 text-sm uppercase tracking-[0.3em]">max 4 osoby · 1 manželská postel · 1 rozkládací pohovka</p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Útulný apartmán ve Vrbně pod Pradědem s výhledem na hory. K dispozici je terasa, Wi-Fi a parkování zdarma,
            plně vybavená kuchyň a koupelna se sprchou.
          </p>
          <p>
            V obývacím pokoji je rozkládací pohovka, kde může plnohodnotně spát jeden dospělý nebo max 2 menší děti.
          </p>
          <p>
            V přízemí je sklepní dřevěná uzamykatelná kóje – samostatná pro každý apartmán, na uložení lyží nebo
            horských kol.
          </p>
        </div>
      </section>

      <section className="bg-secondary px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-center text-4xl">V okolí</h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {nearby.map((n) => (
              <div key={n.name} className="text-center">
                <div className="font-display text-4xl text-primary">{n.km}</div>
                <div className="mt-2 font-medium">{n.name}</div>
                <div className="text-sm text-muted-foreground">{n.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>




      <div className="mx-auto max-w-4xl space-y-24 px-6 py-20">
        {sections.filter((s) => s.photos.length > 0).map((s) => (
          <section key={s.title}>
            <h2 className="mb-6 text-4xl">{s.title}</h2>
            <Gallery photos={s.photos} title={s.title} />
            {s.items.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-border px-4 py-1.5 text-sm">{it}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section className="bg-secondary px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-4xl">Ceník</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {prices.map((p) => (
              <div key={p.season} className="rounded-sm bg-card p-8 text-center">
                <div className="text-sm uppercase tracking-widest text-muted-foreground">{p.season}</div>
                <div className="mt-3 font-display text-4xl">{p.price}</div>
                <div className="text-sm text-muted-foreground">/ noc</div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="https://www.booking.com/Share-XuddQVE" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-primary px-8 py-3 text-sm font-medium uppercase tracking-widest text-primary-foreground hover:opacity-90">Rezervovat na Booking.com</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="mb-10 text-center text-4xl">Kontakt</h2>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xl font-medium">Monika Bařinová</p>
            <a href="mailto:barinovamonika35@seznam.cz" className="flex items-center gap-3 hover:text-primary"><Mail className="h-4 w-4 text-primary" />barinovamonika35@seznam.cz</a>
            <a href="tel:+420603307568" className="flex items-center gap-3 hover:text-primary"><Phone className="h-4 w-4 text-primary" />603 307 568</a>
            <a href="tel:+420735885725" className="flex items-center gap-3 hover:text-primary"><Phone className="h-4 w-4 text-primary" />735 885 725</a>
            <p className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 text-primary" />Žižkova 134<br />793 26 Vrbno pod Pradědem</p>
          </div>
          <iframe
            title="Mapa"
            src="https://maps.google.com/maps?q=%C5%BDi%C5%BEkova%20134%2C%20Vrbno%20pod%20Prad%C4%9Bdem&z=15&output=embed"
            className="h-72 w-full rounded-sm border-0"
            loading="lazy"
          />
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">Apartmán Nika · Vrbno pod Pradědem</footer>
    </main>
  );
}
