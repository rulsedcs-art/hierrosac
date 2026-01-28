
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGallery from './components/ProductGallery';
import AdminDashboard from './components/AdminDashboard';
import ContactSection from './components/ContactSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { Product, AppSection, User } from './types';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Trailer Batán Reforzado AC',
    category: 'Trailers',
    price: 980000,
    description: 'Hierro estructural de alta resistencia, eje con rulemanes blindados y pintura epoxi.',
    imageUrls: [
      'https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1531871210433-f938f3526d7f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '2',
    name: 'Portón Industrial Hierro/Madera',
    category: 'Rejas',
    price: 1450000,
    description: 'Marco de hierro pesado con listones de madera dura seleccionada. Estilo vanguardista.',
    imageUrls: [
      'https://images.unsplash.com/photo-1517420829317-916a42b8d000?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517420829317-916a42b8d000?auto=format&fit=crop&q=80&w=800&sig=1',
      'https://images.unsplash.com/photo-1517420829317-916a42b8d000?auto=format&fit=crop&q=80&w=800&sig=2'
    ]
  },
  {
    id: '3',
    name: 'Asador Completo AC',
    category: 'Asadores',
    price: 320000,
    description: 'Varilla redonda maciza, fogonero lateral y estante de madera tratada.',
    imageUrls: [
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
    ]
  }
];

const App: React.FC = () => {
  const [section, setSection] = useState<AppSection>(AppSection.Home);
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('hierros_ac_catalog');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migración simple de imageUrl a imageUrls si es necesario
        return parsed.map((p: any) => ({
          ...p,
          imageUrls: p.imageUrls || (p.imageUrl ? [p.imageUrl] : [])
        }));
      }
      return INITIAL_PRODUCTS;
    } catch (e) {
      return INITIAL_PRODUCTS;
    }
  });

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  useEffect(() => {
    localStorage.setItem('hierros_ac_catalog', JSON.stringify(products));
  }, [products]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.username === 'admin' && loginForm.password === 'hierrosac2024') {
      setUser({ username: 'admin', isAdmin: true });
    } else {
      alert('Acceso denegado. Verifique usuario y contraseña.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setSection(AppSection.Home);
  };

  const renderContent = () => {
    if (section === AppSection.Admin) {
      if (!user?.isAdmin) {
        return (
          <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-6 pt-24">
            <div className="glass-card p-12 rounded-3xl w-full max-w-md animate-fade-in shadow-2xl border-orange-500/10">
              <div className="w-20 h-20 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                <span className="text-4xl font-heading font-bold text-white">AC</span>
              </div>
              <h2 className="text-3xl font-heading font-bold mb-8 text-center text-white">GESTIÓN INTERNA</h2>
              <form onSubmit={handleLogin} className="space-y-6">
                <input 
                  type="text" 
                  placeholder="Usuario" 
                  value={loginForm.username}
                  onChange={e => setLoginForm(p => ({...p, username: e.target.value}))}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none transition-all text-white"
                  required
                />
                <input 
                  type="password" 
                  placeholder="Contraseña" 
                  value={loginForm.password}
                  onChange={e => setLoginForm(p => ({...p, password: e.target.value}))}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none transition-all text-white"
                  required
                />
                <button type="submit" className="w-full py-4 bg-orange-600 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-orange-700 transition-all hover:scale-[1.02]">
                  Acceder
                </button>
              </form>
            </div>
          </div>
        );
      }
      return <AdminDashboard products={products} setProducts={setProducts} onLogout={handleLogout} />;
    }

    return (
      <main className="animate-fade-in">
        <Hero onExplore={() => {
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
          setSection(AppSection.Products);
        }} />
        <div id="catalog"><ProductGallery products={products} /></div>
        <div id="contact"><ContactSection /></div>
        
        <footer className="bg-zinc-950 py-16 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-600 rounded flex items-center justify-center font-heading font-bold text-lg text-white">AC</div>
                <span className="font-heading text-2xl font-bold uppercase tracking-tighter">Hierros AC</span>
              </div>
              <p className="text-gray-500 text-sm max-w-xs">Azopardo 735, Río Cuarto. Córdoba. Expertos en herrería de alta gama.</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-2">
              <p className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-4">Secciones</p>
              <div className="flex gap-8 text-xs font-bold uppercase text-gray-500">
                <button onClick={() => setSection(AppSection.Home)} className="hover:text-orange-500 transition-colors">Inicio</button>
                <button onClick={() => setSection(AppSection.Products)} className="hover:text-orange-500 transition-colors">Productos</button>
                <button onClick={() => setSection(AppSection.Contact)} className="hover:text-orange-500 transition-colors">Contacto</button>
                <button onClick={() => setSection(AppSection.Admin)} className="text-white/30 hover:text-white transition-colors">Admin</button>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-widest font-bold">
            © 2024 HIERROS AC - RÍO CUARTO - TODOS LOS DERECHOS RESERVADOS
          </div>
        </footer>
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar 
        currentSection={section} 
        onNavigate={(s) => {
          setSection(s);
          if (s === AppSection.Admin) {
             window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
             const id = s === AppSection.Products ? 'catalog' : s;
             const el = document.getElementById(id);
             if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }} 
        isAdmin={!!user?.isAdmin}
      />
      
      {renderContent()}
      
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
