'use client';

import { useState } from 'react';

export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Contacto desde el portafolio: ${data.get('subject')}`;
    const body = `Hola, soy ${data.get('name')} (${data.get('email')}).\n\n${data.get('message')}`;
    // Abre el cliente de correo del visitante con el mensaje listo para enviar
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input =
    'w-full rounded-2xl border border-cinna-200 bg-white/80 px-4 py-3 text-cinna-900 placeholder:text-cinna-800/40 outline-none transition focus:border-cinna-400 focus:ring-4 focus:ring-cinna-200/60';

  return (
    <form onSubmit={handleSubmit} className="glass space-y-5 rounded-3xl p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-cinna-800">
            Nombre
          </label>
          <input id="name" name="name" required minLength={2} placeholder="Tu nombre" className={input} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-cinna-800">
            Correo
          </label>
          <input id="email" name="email" type="email" required placeholder="tu@correo.com" className={input} />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-cinna-800">
          Asunto
        </label>
        <input id="subject" name="subject" required placeholder="¿En qué te puedo ayudar?" className={input} />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-cinna-800">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Cuéntame sobre tu proyecto o idea..."
          className={`${input} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-cinna-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-cinna-600/30 transition hover:-translate-y-0.5 hover:bg-cinna-700"
      >
        Enviar mensaje ✉️
      </button>
      {sent && (
        <p role="status" className="rounded-2xl bg-cinna-100 px-4 py-3 text-center text-sm font-medium text-cinna-700">
          ¡Listo! Se abrió tu aplicación de correo con el mensaje preparado ☁️
        </p>
      )}
    </form>
  );
}
