"use client";

import { useState } from "react";

const contactMethods = [
  {
    title: "Email",
    value: "contact@marakeshwedding.com",
    href: "mailto:contact@marakeshwedding.com",
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "WhatsApp",
    value: "+212 XXX XXX XXX",
    href: "https://wa.me/212XXXXXXXXX",
    icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  },
  {
    title: "Telegram",
    value: "@marakeshwedding",
    href: "https://t.me/marakeshwedding",
    icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
  },
  {
    title: "Instagram",
    value: "@marakeshwedding",
    href: "https://instagram.com/marakeshwedding",
    icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: integrate with email service
    alert("Спасибо! Мы свяжемся с вами в ближайшее время.");
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=1920&h=800&fit=crop')",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Контакты
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Как марокканская мастерская, мы создаем события, отражающие личность каждого клиента
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactMethods.map((method) => (
              <a
                key={method.title}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-brand/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={method.icon} />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-serif)] font-semibold text-brown mb-1">
                  {method.title}
                </h3>
                <p className="text-sm text-brown-light group-hover:text-brand transition-colors">
                  {method.value}
                </p>
              </a>
            ))}
          </div>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-brown text-center mb-4">
              Оставить заявку
            </h2>
            <p className="text-brown-light text-center mb-10">
              Расскажите о вашем мероприятии, и мы свяжемся с вами в течение 24 часов.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brown mb-2">Ваше имя *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-beige bg-white text-brown focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                    placeholder="Имя и фамилия"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-beige bg-white text-brown focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brown mb-2">Телефон / WhatsApp</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-beige bg-white text-brown focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown mb-2">Желаемая дата</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-beige bg-white text-brown focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown mb-2">Количество гостей</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige bg-white text-brown focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                >
                  <option value="">Выберите</option>
                  <option value="2">Только мы двое (элопмент)</option>
                  <option value="2-20">2-20 гостей</option>
                  <option value="20-50">20-50 гостей</option>
                  <option value="50-100">50-100 гостей</option>
                  <option value="100+">Более 100 гостей</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown mb-2">Расскажите о вашей мечте *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-beige bg-white text-brown focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand resize-none"
                  placeholder="Опишите вашу идеальную свадьбу или мероприятие..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="inline-block bg-brand hover:bg-brand-dark text-white font-medium px-10 py-4 rounded-full transition-colors text-lg"
                >
                  Отправить заявку
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
