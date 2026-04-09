import Link from "next/link";

const whyCards = [
  {
    title: "Идеальный климат",
    desc: "Среднегодовая температура +20\u00b0C. Солнце 300 дней в году \u2014 идеально для свадьбы под открытым небом.",
    icon: "\u2600\ufe0f",
  },
  {
    title: "3 часа от Москвы",
    desc: "Прямые рейсы из Москвы и Санкт-Петербурга. Безвизовый въезд для граждан России.",
    icon: "\u2708\ufe0f",
  },
  {
    title: "Богатая культура",
    desc: "Тысячелетний город, где переплетаются восточная роскошь и современный комфорт.",
    icon: "\ud83c\udfdb\ufe0f",
  },
  {
    title: "Wellness и спа",
    desc: "Хаммамы, йога, медитация, спа-ритуалы \u2014 идеальный отдых до и после свадьбы.",
    icon: "\ud83e\uddf4",
  },
];

const services = [
  {
    title: "Свадьбы",
    desc: "От камерной церемонии до роскошного торжества \u2014 мы организуем свадьбу вашей мечты в сердце Марракеша.",
    href: "/weddings",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
  },
  {
    title: "Мероприятия",
    desc: "Корпоративные события, частные торжества, фотосессии и ретриты в уникальных локациях Марокко.",
    href: "/events",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop",
  },
];

const testimonials = [
  {
    name: "Анна и Дмитрий",
    text: "Наша свадьба в Марракеше стала самым волшебным днем в нашей жизни. Команда продумала каждую деталь!",
    location: "Москва",
  },
  {
    name: "Екатерина и Михаил",
    text: "Мы мечтали о чем-то особенном, и получили гораздо больше. Гости до сих пор вспоминают нашу свадьбу.",
    location: "Санкт-Петербург",
  },
  {
    name: "Ольга и Алексей",
    text: "Профессионализм на высшем уровне. Нам не пришлось волноваться ни о чем \u2014 все было идеально.",
    location: "Дубай",
  },
];

const blogPosts = [
  {
    title: "Как спланировать свадьбу в Марокко: полный гид",
    excerpt: "Пошаговое руководство по организации незабываемой свадьбы в Марракеше для русскоязычных пар.",
    image: "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?w=400&h=300&fit=crop",
  },
  {
    title: "Топ-6 тем для свадьбы под открытым небом",
    excerpt: "Вдохновляющие идеи для оформления свадьбы на свежем воздухе в марокканском стиле.",
    image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=400&h=300&fit=crop",
  },
  {
    title: "Лучшие локации для свадьбы в Марракеше",
    excerpt: "Обзор самых красивых риадов, вилл и отелей для проведения свадебного торжества.",
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=400&h=300&fit=crop",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1548018560-c7196e4f2bef?w=1920&h=1080&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Свадьба вашей мечты в Марракеше
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Мы создаем уникальные и незабываемые моменты в жизни людей. Организация
            свадеб и мероприятий в самом сердце Марокко.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand hover:bg-brand-dark text-white font-medium px-8 py-4 rounded-full transition-colors text-lg"
          >
            Оставить заявку
          </Link>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown mb-6">
              Бутик-агентство свадебного планирования
            </h2>
            <p className="text-brown-light leading-relaxed mb-6">
              Marakesh Wedding \u2014 это бутик-агентство по организации свадеб и мероприятий,
              специализирующееся на индивидуальных свадьбах для русскоязычных пар в Марракеше.
              Мы берем на себя все: от выбора площадки до координации в день торжества.
            </p>
            <p className="text-brown-light leading-relaxed mb-8">
              Наша команда знает Марокко изнутри и работает только с проверенными партнерами,
              чтобы ваша свадьба стала именно такой, о которой вы мечтали.
            </p>
            <Link
              href="/about"
              className="text-brand font-medium hover:text-brand-dark transition-colors"
            >
              Узнать больше о нас &rarr;
            </Link>
          </div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=600&h=750&fit=crop"
              alt="Марракеш"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown text-center mb-16">
            Наши услуги
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative overflow-hidden rounded-2xl aspect-[3/2]"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/80 text-sm">{service.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Marrakech */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown text-center mb-4">
            Почему Марракеш?
          </h2>
          <p className="text-brown-light text-center mb-16 max-w-2xl mx-auto">
            Марракеш \u2014 это идеальное место для свадьбы вашей мечты. Вот почему.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-brown mb-3">
                  {card.title}
                </h3>
                <p className="text-brown-light text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown text-center mb-16">
            Портфолио
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "photo-1519741497674-611481863552",
              "photo-1511795409834-ef04bbd61622",
              "photo-1520854221256-17451cc331bf",
              "photo-1465495976277-4387d4b0b4c6",
              "photo-1519225421980-715cb0215aed",
              "photo-1507003211169-0a1dd7228f2d",
            ].map((id, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${id}?w=400&h=400&fit=crop`}
                  alt={`Портфолио ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="inline-block border-2 border-brand text-brand hover:bg-brand hover:text-white font-medium px-8 py-3 rounded-full transition-colors"
            >
              Смотреть все работы
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown text-center mb-16">
            Отзывы наших пар
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-brand-light text-3xl mb-4">&ldquo;</div>
                <p className="text-brown-light leading-relaxed mb-6">{t.text}</p>
                <div>
                  <p className="font-[family-name:var(--font-serif)] font-semibold text-brown">
                    {t.name}
                  </p>
                  <p className="text-sm text-brown-light">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-brown text-center mb-16">
            Блог
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.title} className="group">
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-brown mb-2 group-hover:text-brand transition-colors">
                  {post.title}
                </h3>
                <p className="text-brown-light text-sm">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-brand text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold mb-6">
            Готовы начать планировать?
          </h2>
          <p className="text-white/80 mb-10 text-lg">
            Свяжитесь с нами, и мы поможем воплотить свадьбу вашей мечты в реальность.
            Первая консультация бесплатно.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand hover:bg-cream font-medium px-8 py-4 rounded-full transition-colors text-lg"
          >
            Связаться с нами
          </Link>
        </div>
      </section>
    </>
  );
}
