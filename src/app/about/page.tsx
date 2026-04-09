import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "О нас — Marakesh Wedding",
  description: "Наша история, миссия и подход к организации свадеб в Марракеше.",
};

const values = [
  {
    title: "Аутентичность",
    desc: "Мы интегрируем подлинные марокканские традиции и местный колорит в каждое мероприятие.",
  },
  {
    title: "Уникальность",
    desc: "Каждая свадьба — отражение личности пары. Никаких шаблонов, только индивидуальный подход.",
  },
  {
    title: "Впечатления",
    desc: "Мы создаем не просто мероприятия, а незабываемые впечатления для вас и ваших гостей.",
  },
];

const pillars = [
  {
    title: "Наша цель",
    desc: "Проводить исключительные мероприятия с элегантностью, профессионализмом и вниманием к каждой детали через сеть проверенных партнеров.",
  },
  {
    title: "Наше стремление",
    desc: "Создавать незабываемые впечатления, которые заставят вас и ваших гостей влюбиться в Марракеш.",
  },
  {
    title: "Наш подход",
    desc: "Индивидуальный, персонализированный подход к каждому мероприятию. Мы превращаем ваше видение в реальность.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1920&h=800&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            О нас
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Мы организуем свадьбы и мероприятия в Марракеше. Вот наша история.
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=800&fit=crop"
              alt="Основатель"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-brown mb-6">
              Наша история
            </h2>
            <p className="text-brown-light leading-relaxed mb-4">
              Marakesh Wedding родилась из любви к Марокко и желания показать русскоязычным парам
              всю красоту и магию этой страны. Мы знаем Марракеш изнутри — его лучшие локации,
              самых талантливых мастеров и секретные места, которые не найти в путеводителях.
            </p>
            <p className="text-brown-light leading-relaxed mb-4">
              Наша команда обладает многолетним опытом в сфере luxury-событий и глубоким пониманием
              марокканской культуры. Мы свободно говорим на русском, английском, французском и арабском,
              что позволяет нам эффективно координировать работу с местными поставщиками.
            </p>
            <p className="text-brown-light leading-relaxed">
              Мы организуем 8-10 свадеб в год, уделяя максимум внимания каждой паре.
              Для нас качество всегда важнее количества.
            </p>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="text-center">
                <h3 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-brown mb-4">
                  {pillar.title}
                </h3>
                <p className="text-brown-light leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown mb-16">
            Наши ценности
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-brand mb-3">
                  {v.title}
                </h3>
                <p className="text-brown-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-beige text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-brown mb-6">
            Давайте познакомимся
          </h2>
          <p className="text-brown-light mb-8">
            Расскажите нам о вашей мечте, и мы поможем ее осуществить.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand hover:bg-brand-dark text-white font-medium px-8 py-4 rounded-full transition-colors"
          >
            Связаться с нами
          </Link>
        </div>
      </section>
    </>
  );
}
