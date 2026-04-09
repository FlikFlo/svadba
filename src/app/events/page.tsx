import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Мероприятия — Marakesh Wedding",
  description: "Корпоративные события, частные торжества, фотосессии и ретриты в Марракеше.",
};

const eventTypes = [
  {
    title: "Корпоративные мероприятия",
    desc: "Организация мероприятий, отражающих ценности вашей компании. От конференций и тимбилдингов до масштабных корпоративов с развлекательной программой в уникальных локациях Марракеша.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
  },
  {
    title: "Частные торжества",
    desc: "Дни рождения, юбилеи, девичники, помолвки и другие особые события. Мы продумаем каждую деталь — от декора и музыки до кейтеринга и развлечений.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop",
  },
  {
    title: "Фотосессии и инфлюенсеры",
    desc: "Координация рекламных и editorial-съемок в Марракеше. Подбор локаций, организация логистики, работа с местными поставщиками для создания идеального контента.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
  },
  {
    title: "Ретриты",
    desc: "Индивидуальные программы для души и тела: йога-ретриты, бизнес-ретриты, творческие мастерские. Профессиональные инструкторы и лучшие площадки Марокко.",
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop",
  },
];

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=800&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Мероприятия
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Аутентичность и связь с людьми
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-brown-light text-lg leading-relaxed">
            Помимо свадеб мы организуем частные торжества и корпоративные мероприятия:
            запуски продуктов, тимбилдинги, медиа-съемки и ретриты.
            Марракеш — идеальная декорация для любого события.
          </p>
        </div>
      </section>

      {/* Event Types */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto space-y-20">
          {eventTypes.map((event, i) => (
            <div
              key={event.title}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-brown mb-4">
                  {event.title}
                </h2>
                <p className="text-brown-light leading-relaxed mb-8">{event.desc}</p>
                <Link
                  href="/contact"
                  className="inline-block bg-brand hover:bg-brand-dark text-white font-medium px-6 py-3 rounded-full transition-colors"
                >
                  Получить предложение
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
