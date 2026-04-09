import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Отзывы — Marakesh Wedding",
  description: "Отзывы наших клиентов о свадьбах в Марракеше.",
};

const testimonials = [
  {
    name: "Анна и Дмитрий",
    location: "Москва",
    date: "Октябрь 2024",
    text: "Наша свадьба в Марракеше стала самым волшебным днем в нашей жизни. Команда Marakesh Wedding продумала каждую деталь — от выбора риада до последнего лепестка на столе. Гости до сих пор говорят, что это была лучшая свадьба, на которой они были!",
  },
  {
    name: "Екатерина и Михаил",
    location: "Санкт-Петербург",
    date: "Апрель 2024",
    text: "Мы мечтали о чем-то особенном и получили гораздо больше. Церемония в пустыне Агафай на закате — это было что-то невероятное. Спасибо за то, что сделали наш день абсолютно идеальным.",
  },
  {
    name: "Ольга и Алексей",
    location: "Дубай",
    date: "Март 2024",
    text: "Профессионализм на высшем уровне. Нам не пришлось волноваться ни о чем — все было организовано безупречно. Особенно оценили знание местной культуры и связи с лучшими поставщиками.",
  },
  {
    name: "Мария и Сергей",
    location: "Казань",
    date: "Сентябрь 2023",
    text: "Выбрать свадьбу в Марокко было лучшим решением. Климат, атмосфера, еда — все было потрясающе. А организация — просто на высоте. Рекомендуем всем, кто мечтает о необычной свадьбе!",
  },
  {
    name: "Дарья и Виктор",
    location: "Лондон",
    date: "Июнь 2023",
    text: "Мы живем в Лондоне и организовывать свадьбу удаленно казалось невозможным. Но команда взяла все на себя. Каждый видеозвонок, каждое решение — все было четко и профессионально. Результат превзошел все ожидания.",
  },
  {
    name: "Наталья и Андрей",
    location: "Москва",
    date: "Ноябрь 2023",
    text: "Наш элопмент в Марракеше — самое романтичное, что случалось в нашей жизни. Всего два часа, но какие! Фотографии получились просто сказочные. Спасибо за эту магию.",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&h=800&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Отзывы
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Что говорят наши пары
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="text-brand-light text-4xl mb-4">&ldquo;</div>
              <p className="text-brown-light leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-[family-name:var(--font-serif)] font-semibold text-brown">
                    {t.name}
                  </p>
                  <p className="text-sm text-brown-light">{t.location}</p>
                </div>
                <p className="text-sm text-brand">{t.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-beige text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-brown mb-6">
            Хотите стать следующей счастливой парой?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-brand hover:bg-brand-dark text-white font-medium px-8 py-4 rounded-full transition-colors"
          >
            Оставить заявку
          </Link>
        </div>
      </section>
    </>
  );
}
