import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Блог — Marakesh Wedding",
  description: "Статьи и советы по организации свадьбы в Марракеше.",
};

const posts = [
  {
    title: "Как спланировать свадьбу в Марокко: полный гид",
    excerpt:
      "Пошаговое руководство по организации незабываемой свадьбы в Марракеше. От выбора сезона до оформления документов.",
    date: "15 марта 2024",
    category: "Планирование",
    image: "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?w=600&h=400&fit=crop",
  },
  {
    title: "Топ-6 тем для свадьбы под открытым небом",
    excerpt:
      "Вдохновляющие идеи для оформления свадьбы на свежем воздухе. Бохо, восточная роскошь, минимализм и другие стили.",
    date: "28 февраля 2024",
    category: "Вдохновение",
    image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&h=400&fit=crop",
  },
  {
    title: "Лучшие локации для свадьбы в Марракеше",
    excerpt:
      "Обзор самых красивых риадов, вилл, отелей и необычных площадок для проведения свадебного торжества.",
    date: "10 февраля 2024",
    category: "Локации",
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=600&h=400&fit=crop",
  },
  {
    title: "Свадебные традиции Марокко",
    excerpt:
      "Узнайте о богатых свадебных традициях Марокко и как интегрировать их в вашу церемонию для создания уникальной атмосферы.",
    date: "25 января 2024",
    category: "Культура",
    image: "https://images.unsplash.com/photo-1548018560-c7196e4f2bef?w=600&h=400&fit=crop",
  },
  {
    title: "Что нужно знать о безвизовом въезде в Марокко",
    excerpt:
      "Практический гид для российских граждан: документы, перелеты, страховка и полезные советы для путешествия.",
    date: "15 января 2024",
    category: "Практика",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=600&h=400&fit=crop",
  },
  {
    title: "Кейтеринг на свадьбе в Марокко: что попробовать",
    excerpt:
      "Гид по марокканской кухне для свадебного меню. Тажин, кускус, пастилья и другие блюда, которые покорят ваших гостей.",
    date: "5 января 2024",
    category: "Еда",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
  },
];

export default function BlogPage() {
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
            Блог
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Советы и вдохновение для вашей свадьбы в Марокко
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.title} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium text-brand bg-brand/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-brown-light">{post.date}</span>
                </div>
                <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-brown mb-2 group-hover:text-brand transition-colors">
                  {post.title}
                </h2>
                <p className="text-brown-light text-sm leading-relaxed">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
