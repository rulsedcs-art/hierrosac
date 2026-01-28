
import React, { useState, useEffect } from 'react';
import { getWorkshopLocationInfo } from '../services/geminiService';

const ContactSection: React.FC = () => {
  const [aiInfo, setAiInfo] = useState<{ text: string, sources: any[] }>({ text: 'Cargando información del taller...', sources: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const lat = -33.1238;
        const lng = -64.3489;
        const info = await getWorkshopLocationInfo("Explica por qué la ubicación de Azopardo 735 en Río Cuarto, Córdoba, es ideal para un taller de herrería industrial como Hierros AC.", lat, lng);
        setAiInfo(info);
      } catch (e) {
        setAiInfo({ text: "Estamos ubicados en Azopardo 735, Río Cuarto. ¡Te esperamos!", sources: [] });
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);

  return (
    <section id="contact" className="py-24 px-6 bg-zinc-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="animate-fade-in">
          <h2 className="text-4xl font-heading font-bold mb-8 text-white uppercase tracking-tighter">
            NUESTRO <span className="text-orange-500">TALLER</span>
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-orange-600/10 text-orange-500 flex items-center justify-center rounded-lg border border-orange-500/20">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-xl text-white">Ubicación</h4>
                <p className="text-gray-400">Azopardo 735, Río Cuarto, Córdoba</p>
              </div>
            </div>
            
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-orange-600/10 text-orange-500 flex items-center justify-center rounded-lg border border-orange-500/20">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-xl text-white">Teléfonos</h4>
                <p className="text-gray-400 font-mono">358 4847499</p>
                <p className="text-gray-400 font-mono">358 4847500</p>
              </div>
            </div>

            <div className="p-8 glass-card rounded-2xl border-orange-500/20">
              <h5 className="text-orange-500 font-bold uppercase text-xs tracking-widest mb-4">Ubicación Inteligente</h5>
              {loading ? (
                <div className="flex items-center gap-3 text-gray-500">
                  <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm">Analizando entorno...</span>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-gray-300 leading-relaxed italic">"{aiInfo.text}"</p>
                  <div className="flex flex-wrap gap-2">
                    {aiInfo.sources?.map((s, i) => s.maps && (
                      <a 
                        key={i} 
                        href={s.maps.uri} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[10px] bg-orange-600/20 text-orange-400 px-3 py-1.5 rounded-full border border-orange-500/30 hover:bg-orange-600 hover:text-white transition-all font-bold uppercase"
                      >
                        Ver Mapa
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="glass-card p-10 rounded-3xl">
          <h3 className="text-2xl font-heading font-bold mb-8">CONTACTANOS</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Nombre</label>
                <input type="text" placeholder="Tu nombre" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none transition-all text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                <input type="email" placeholder="tu@email.com" className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none transition-all text-white" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Mensaje</label>
              <textarea placeholder="Detalla tu pedido de trailers, rejas o asadores..." className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none h-32 resize-none text-white"></textarea>
            </div>
            <button className="w-full py-5 bg-orange-600 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-orange-700 hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all">
              Enviar Consulta
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
