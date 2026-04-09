import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Свадьбы — Marakesh Wedding",
  description: "Организация свадеб в Марракеше: полное планирование, координация, элопмент.",
};

const packages = [
  {
    title: "Полная организация",
    subtitle: "Full-Service Planning",
    desc: "Мы берем на себя все от А до Я: подбор площадки, декор, кейтеринг, фото и видео, музыку, транспорт и координацию в день свадьбы.",
    features: [
      "Подбор и бронирование площадки",
      "Разработка концепции и дизайна",
      "Координация всех подрядчиков",
      "Составление бюджета и тайминга",
      "Организация размещения гостей",
      "Координация в день свадьбы",
      "Культурное сопровождение",
    ],
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
  },
  {
    title: "Координация месяца",
    subtitle: "Month-of Coordination",
    desc: "Вы планируете сами, а мы подключаемся за месяц до свадьбы, чтобы убедиться, что все идет по плану, и координируем день торжества.",
    features: [
      "Проверка всех договоров",
      "Финальная координация с подрядчиками",
      "Составление детального тайминга",
      "Репетиция церемонии",
      "Полная координация в день свадьбы",
      "Решение любых вопросов на месте",
    ],
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop",
  },
  {
    title: "Частичная организация",
    subtitle: "Part-Time Planning",
    desc: "Гибкий формат: выбирайте только те услуги, которые вам нужны. Идеально, если вам нужна помощь с конкретными аспектами.",
    features: [
      "Подбор подрядчиков по запросу",
      "Консультации по площадкам",
      "Помощь с дизайном и декором",
      "Марокканские традиции и культура",
      "Логистика и транспорт",
    ],
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&h=400&fit=crop",
  },
  {
    title: "Элопмент",
    subtitle: "Elopement Planning",
    desc: "Камерная свадьба для двоих или в узком кругу. Романтичная церемония в самых красивых локациях Марракеша.",
    features: [
      "Подбор романтичной локации",
      "Профессиональный фотограф и видеограф",
      "Оффициант церемонии",
      "Макияж и прическа",
      "Букет и бутоньерка",
      "Романтичный ужин для двоих",
    ],
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop",
  },
];

export default function WeddingsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&h=800&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Свадьбы
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Создаем уникальный опыт и незабываемые воспоминания
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-brown-light text-lg leading-relaxed">
            Как и каждая пара уникальна, так и каждый наш свадебный пакет индивидуален.
            Мы адаптируем наши услуги под ваши потребности, бюджет и мечты.
            Будь то камерная церемония на двоих или грандиозное торжество на 200 гостей —
            мы сделаем это незабываемым.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto space-y-20">
          {packages.map((pkg, i) => (
            <div
              key={pkg.title}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <p className="text-brand text-sm font-medium uppercase tracking-wider mb-2">
                  {pkg.subtitle}
                </p>
                <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-brown mb-4">
                  {pkg.title}
                </h2>
                <p className="text-brown-light leading-relaxed mb-6">{pkg.desc}</p>
                <ul className="space-y-2 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-brown-light text-sm">
                      <svg className="w-5 h-5 text-brand-light flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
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
