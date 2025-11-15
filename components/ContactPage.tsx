import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <section className="pt-48 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Contato e Localização</h1>
          <div className="w-20 h-1 bg-mov-charcoal mt-2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <form 
            action="mailto:contato.clicklocadora@gmail.com" 
            method="POST" 
            encType="text/plain"
            className="space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input type="text" name="name" id="name" placeholder="Informe seu nome" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-mov-charcoal focus:border-mov-charcoal" required />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <input type="email" name="email" id="email" placeholder="Informe seu e-mail" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-mov-charcoal focus:border-mov-charcoal" required />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
              <input type="tel" name="phone" id="phone" placeholder="Informe seu telefone" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-mov-charcoal focus:border-mov-charcoal" />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Assunto</label>
              <input type="text" name="subject" id="subject" placeholder="Informe o assunto" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-mov-charcoal focus:border-mov-charcoal" required />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
              <textarea name="message" id="message" rows={5} placeholder="Escreva sua mensagem" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-mov-charcoal focus:border-mov-charcoal" required></textarea>
            </div>
            <div>
              <button type="submit" className="w-full md:w-auto bg-mov-charcoal text-white font-bold py-3 px-10 rounded-lg hover:bg-opacity-90 transition-all duration-300">
                Enviar
              </button>
            </div>
          </form>

          {/* Map and Address */}
          <div>
            <div className="mb-8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.380721226023!2d-43.37184288541249!3d-22.93630134440801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x99611598634839%3A0x65243c3569a23bfa!2sR.%20Alfredo%20Ceschiatti%2C%2055%20-%20Jacarepagu%C3%A1%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022775-045!5e0!3m2!1spt-BR!2sbr!4v1716922855148!5m2!1spt-BR!2sbr"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Click Locadora"
              ></iframe>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Onde estamos</h2>
              <div className="w-20 h-1 bg-mov-charcoal mt-2 mb-6"></div>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">Unidade Física – Barra Olímpica – RJ</h3>
                <p>Rua Alfredo Ceschiatti, 55 – Barra Olímpica, Rio de Janeiro – RJ, 22775-045</p>
                <p>
                  Telefone / WhatsApp: <a href="https://wa.me/5521995634018" target="_blank" rel="noopener noreferrer" className="text-mov-charcoal hover:underline">(21) 99563-4018</a>
                </p>
                <p>
                  E-mail: <a href="mailto:contato.clicklocadora@gmail.com" className="text-mov-charcoal hover:underline">contato.clicklocadora@gmail.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;