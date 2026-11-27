'use client';

import { useState, type FormEvent } from 'react';
import { PARTNER_CATEGORIES, partnerWhatsappLink, type PartnerInput } from '@/lib/partner';
import { site } from '@/lib/site';

/** Formulário de fornecedor: nada é armazenado, tudo segue para o WhatsApp da Camilli. */
export function PartnerForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as unknown as PartnerInput;
    window.open(partnerWhatsappLink(data, site.phoneRaw), '_blank', 'noopener');
    setSent(true);
  }

  return (
    <form className="partner-form" onSubmit={onSubmit}>
      <label>
        Seu nome *
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Empresa
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        Categoria *
        <select name="category" required defaultValue="">
          <option value="" disabled>
            Selecione
          </option>
          {PARTNER_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <label>
        Cidade / região que atende *
        <input name="city" required placeholder="Ex.: Curitiba e RMC" />
      </label>
      <label>
        Instagram ou portfólio *
        <input name="portfolio" required placeholder="@seuperfil ou link" />
      </label>
      <label>
        Tempo de mercado
        <input name="yearsInMarket" placeholder="Ex.: 3 anos" />
      </label>
      <label className="partner-form__full">
        Como você trabalha
        <textarea name="howYouWork" rows={3} maxLength={500} placeholder="Em poucas linhas: estilo, porte de evento, diferenciais." />
      </label>
      <div className="partner-form__full">
        <button type="submit" className="btn" data-cta="whatsapp-parceiro">
          Enviar pelo WhatsApp
        </button>
        <p className="partner-form__note">
          {sent
            ? 'Abrimos o WhatsApp com seus dados. É só enviar a mensagem por lá.'
            : 'Ao enviar, abrimos o WhatsApp com a mensagem pronta. Nada fica salvo no site.'}
        </p>
      </div>
    </form>
  );
}
