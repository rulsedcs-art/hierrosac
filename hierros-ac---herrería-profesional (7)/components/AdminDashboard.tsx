
import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { generateProductDescription } from '../services/geminiService';

interface AdminDashboardProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, setProducts, onLogout }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({ imageUrls: [] });
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startEditing = (product: Product) => {
    setEditingId(product.id);
    setEditForm({ ...product, imageUrls: [...product.imageUrls] });
  };

  const handleSave = () => {
    setProducts(prev => prev.map(p => p.id === editingId ? { ...p, ...editForm } as Product : p));
    setEditingId(null);
  };

  const handleGenerateDesc = async () => {
    if (!editForm.name || !editForm.category) return;
    setIsGenerating(true);
    const desc = await generateProductDescription(editForm.name, editForm.category);
    setEditForm(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (editForm.imageUrls?.length || 0) < 5) {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const result = readerEvent.target?.result as string;
        setEditForm(prev => ({ 
          ...prev, 
          imageUrls: [...(prev.imageUrls || []), result] 
        }));
      };
      reader.readAsDataURL(file);
    } else if ((editForm.imageUrls?.length || 0) >= 5) {
      alert("Máximo 5 imágenes por producto");
    }
  };

  const addImageUrl = () => {
    const url = prompt("Ingrese la URL de la imagen:");
    if (url && (editForm.imageUrls?.length || 0) < 5) {
      setEditForm(prev => ({ ...prev, imageUrls: [...(prev.imageUrls || []), url] }));
    }
  };

  const removeImage = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      imageUrls: prev.imageUrls?.filter((_, i) => i !== index)
    }));
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto bg-zinc-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/10 flex justify-between items-center bg-zinc-800/50">
          <div>
            <h1 className="text-3xl font-heading font-bold uppercase tracking-tighter">Panel de Administración</h1>
            <p className="text-gray-400 text-sm font-light">Gestión de Catálogo Multi-Imagen</p>
          </div>
          <button 
            onClick={onLogout}
            className="px-6 py-2 border border-red-500/50 text-red-500 text-xs uppercase font-bold hover:bg-red-500/10 transition-all rounded"
          >
            Cerrar Sesión
          </button>
        </div>

        <div className="p-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] uppercase tracking-widest text-gray-500">
                  <th className="pb-4 px-4">Producto (Galería)</th>
                  <th className="pb-4 px-4">Categoría</th>
                  <th className="pb-4 px-4">Precio</th>
                  <th className="pb-4 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map(p => (
                  <tr key={p.id} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-4">
                          {p.imageUrls.slice(0, 3).map((url, i) => (
                            <img key={i} src={url} className="w-12 h-12 object-cover rounded shadow-lg border-2 border-zinc-900" alt="" />
                          ))}
                          {p.imageUrls.length > 3 && (
                            <div className="w-12 h-12 bg-zinc-800 rounded flex items-center justify-center text-[10px] font-bold border-2 border-zinc-900">
                              +{p.imageUrls.length - 3}
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-white">{p.name}</p>
                          <p className="text-[10px] text-gray-500">{p.imageUrls.length} Fotos cargadas</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-[10px] px-2 py-1 bg-zinc-800 text-gray-400 border border-white/5 rounded font-bold uppercase tracking-tighter">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-orange-500">
                      ${p.price.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => startEditing(p)}
                          className="p-2 hover:text-orange-500 transition-colors bg-white/5 rounded"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                        </button>
                        <button 
                          onClick={() => handleDelete(p.id)}
                          className="p-2 hover:text-red-500 transition-colors bg-white/5 rounded"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {editingId && (
          <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
            <div className="bg-zinc-900 border border-white/10 p-8 rounded-2xl w-full max-w-3xl animate-fade-in my-auto shadow-2xl">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-heading font-bold uppercase tracking-tighter">Editar Galería de Producto</h2>
                <button onClick={() => setEditingId(null)} className="text-gray-500 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Multi-Image Section */}
                <div className="col-span-full space-y-4">
                   <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Galería ({editForm.imageUrls?.length}/5)</label>
                      <div className="flex gap-2">
                        <button 
                          onClick={addImageUrl}
                          className="text-[10px] bg-white/5 border border-white/10 px-3 py-1 rounded hover:bg-white/10 transition-colors uppercase font-bold"
                        >
                          + Añadir URL
                        </button>
                        <button 
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[10px] bg-orange-600/20 border border-orange-500/20 text-orange-500 px-3 py-1 rounded hover:bg-orange-600 hover:text-white transition-all uppercase font-bold"
                        >
                          + Subir Foto
                        </button>
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-5 gap-4">
                      {editForm.imageUrls?.map((url, idx) => (
                        <div key={idx} className="aspect-square bg-black rounded-lg border border-white/10 relative group overflow-hidden">
                          <img src={url} className="w-full h-full object-cover" alt="" />
                          <button 
                            onClick={() => removeImage(idx)}
                            className="absolute inset-0 bg-red-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                          </button>
                        </div>
                      ))}
                      {[...Array(5 - (editForm.imageUrls?.length || 0))].map((_, i) => (
                        <div key={i} className="aspect-square bg-white/5 border-2 border-dashed border-white/5 rounded-lg flex items-center justify-center text-gray-600">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        </div>
                      ))}
                   </div>
                   <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Nombre</label>
                  <input 
                    type="text" 
                    value={editForm.name} 
                    onChange={e => setEditForm(prev => ({...prev, name: e.target.value}))}
                    className="w-full bg-black/40 border border-white/10 p-3 rounded text-sm focus:border-orange-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Precio ($)</label>
                  <input 
                    type="number" 
                    value={editForm.price} 
                    onChange={e => setEditForm(prev => ({...prev, price: Number(e.target.value)}))}
                    className="w-full bg-black/40 border border-white/10 p-3 rounded text-sm focus:border-orange-500 outline-none"
                  />
                </div>
                <div className="col-span-full space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Descripción</label>
                    <button 
                      onClick={handleGenerateDesc}
                      disabled={isGenerating}
                      className="text-[10px] uppercase font-bold text-orange-500 hover:text-orange-400 flex items-center gap-1 transition-colors"
                    >
                      {isGenerating ? 'Generando...' : '✨ Optimizar IA'}
                    </button>
                  </div>
                  <textarea 
                    value={editForm.description} 
                    onChange={e => setEditForm(prev => ({...prev, description: e.target.value}))}
                    className="w-full bg-black/40 border border-white/10 p-4 rounded text-sm focus:border-orange-500 outline-none min-h-[100px] resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
                <button 
                  onClick={() => setEditingId(null)}
                  className="px-8 py-3 text-xs uppercase font-bold text-gray-500"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSave}
                  className="px-8 py-3 bg-orange-600 text-white text-xs uppercase font-bold hover:bg-orange-700 transition-all rounded"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
