
import React, { useState, useRef } from 'react';
import { editProductImage } from '../services/geminiService';

const AIImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        setOriginalImage(readerEvent.target?.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!originalImage || !prompt) return;
    setIsProcessing(true);
    
    // Extract base64 part
    const base64Data = originalImage.split(',')[1];
    const mimeType = originalImage.split(';')[0].split(':')[1];
    
    const result = await editProductImage(base64Data, prompt, mimeType);
    if (result) {
      setEditedImage(result);
    }
    setIsProcessing(false);
  };

  return (
    <section className="py-24 px-6 bg-zinc-900 border-y border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 uppercase tracking-widest text-xs font-bold mb-4">Herramientas Avanzadas</h2>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">DISEÑO ASISTIDO POR IA</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            ¿Quieres ver cómo quedaría una de nuestras rejas en tu casa o un trailer con un color específico? Sube una foto y pídele a nuestra IA que la edite.
          </p>
        </div>

        <div className="glass-card p-8 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div 
              className="aspect-video bg-black/40 rounded-lg border-2 border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:border-orange-500/50 transition-all overflow-hidden relative"
              onClick={() => fileInputRef.current?.click()}
            >
              {originalImage ? (
                <img src={originalImage} className="w-full h-full object-cover" alt="Original" />
              ) : (
                <>
                  <svg className="w-12 h-12 text-gray-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                  <span className="text-gray-400 font-semibold uppercase text-xs tracking-widest">Sube tu foto</span>
                </>
              )}
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Instrucción para la IA</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ej: 'Añade una reja de estilo colonial a esta ventana' o 'Cambia el color del trailer a negro mate'"
                className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-sm focus:outline-none focus:border-orange-500 min-h-[100px] resize-none"
              />
            </div>

            <button
              onClick={handleEdit}
              disabled={isProcessing || !originalImage || !prompt}
              className="w-full py-4 bg-orange-600 disabled:bg-zinc-800 disabled:text-gray-500 text-white font-bold uppercase tracking-widest hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Procesando...
                </>
              ) : 'Generar Cambios con Gemini'}
            </button>
          </div>

          <div className="aspect-video bg-black/40 rounded-lg border border-white/10 flex flex-col items-center justify-center overflow-hidden relative">
            {editedImage ? (
              <>
                <img src={editedImage} className="w-full h-full object-cover" alt="Edited" />
                <div className="absolute top-4 right-4 bg-orange-600 text-[10px] font-bold uppercase py-1 px-3 rounded-full">Resultado IA</div>
              </>
            ) : (
              <div className="text-center px-8">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <p className="text-gray-500 text-sm italic">El resultado de la IA aparecerá aquí...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIImageEditor;
