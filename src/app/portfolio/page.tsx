import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Портфолио — Marakesh Wedding",
  description: "Наши работы: свадьбы и мероприятия в Марракеше.",
};

const galleries = [
  {
    title: "Свадьба в риаде",
    images: [
      "photo-1519741497674-611481863552",
      "photo-1511795409834-ef04bbd61622",
      "photo-1520854221256-17451cc331bf",
    ],
  },
  {
    title: "Церемония в пустыне Агафай",
    images: [
      "photo-1465495976277-4387d4b0b4c6",
      "photo-1519225421980-715cb0215aed",
      "photo-1522413452208-996ff3f3e740",
    ],
  },
  {
    title: "Элопмент в Марракеше",
    images: [
      "photo-1478146059778-26028b07395a",
      "photo-1507003211169-0a1dd7228f2d",
      "photo-1537633552985-df8429e8048b",
    ],
  },
  {
    title: "Торжественный ужин",
    images: [
      "photo-1464366400600-7168b8af9bc3",
      "photo-1530103862676-de8c9debad1d",
      "photo-1414235077428-338989a2e8c0",
    ],
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1920&h=800&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Портфолио
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Каждая свадьба — это уникальная история
          </p>
        </div>
      </section>

      {/* Galleries */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-20">
          {galleries.map((gallery) => (
            <div key={gallery.title}>
              <h2 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-brown mb-8">
                {gallery.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.images.map((id, i) => (
                  <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden">
                    <img
                      src={`https://images.unsplash.com/${id}?w=600&h=450&fit=crop`}
                      alt={`${gallery.title} ${i + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
