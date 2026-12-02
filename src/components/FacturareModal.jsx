import React, { useState } from 'react';
import { ArrowLeft, Upload, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export default function FacturareModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    tipPersoana: 'juridica',
    cui: '',
    companie: '',
    regCom: '',
    adresa: '',
    banca: '',
    iban: '',
    numeDelegat: '',
    telefon: '',
    email: '',
    bonFile: null,
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel-red rounded-3xl p-6 sm:p-8 border border-[#ff2a1a]/30 text-white shadow-2xl">
        {/* Prominent Back Button (Fixes the dead-end issue!) */}
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/20 text-zinc-300 hover:text-white hover:bg-[#ff2a1a] hover:border-[#ff2a1a] text-xs font-black uppercase tracking-wider mb-6 transition-all group shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-[#ff2a1a] group-hover:text-white transition-transform group-hover:-translate-x-1" />
          <span>← Înapoi la site</span>
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-extrabold text-2xl text-white">Solicitare Înregistrată cu Succes!</h3>
            <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
              Factura fiscală va fi generată și expediată pe adresa de email specificată ({formData.email || 'email-ul companiei'}) în maximum 1 zi lucrătoare.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-full gold-button font-bold text-xs uppercase tracking-wider"
              >
                Înapoi la Acasă
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="text-center mb-8 border-b border-white/10 pb-6">
              <div className="flex justify-center mb-4">
                <img src="/images/logo-karusel.png" alt="Karusel Auto Spa" className="h-10 w-auto object-contain filter drop-shadow-[0_0_15px_rgba(255,42,26,0.4)]" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-3">
                <FileText className="w-3.5 h-3.5" />
                <span>FORMULAR FACTURĂ FISCALĂ</span>
              </div>
              <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                Solicitare Emitere Factură Fiscală
              </h2>
              <p className="text-xs text-zinc-300 mt-2 max-w-lg mx-auto">
                Pentru emiterea facturii te rugăm să completezi câmpurile de mai jos. Factura va fi transmisă pe email în maximum o zi lucrătoare.
              </p>

              {/* Red Alert Note from Karusel policy */}
              <div className="mt-4 p-3 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center gap-2.5 text-left text-[11px] text-red-200">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>
                  <strong>Atenție:</strong> Factura fiscală se eliberează pentru sume mai mari de 500 lei cu TVA. Pentru sume sub 500 lei vă rugăm să solicitați bon fiscal direct la aparat/casierie.
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              {/* DATE BON NEFISCAL */}
              <div className="space-y-3">
                <h4 className="font-heading font-extrabold uppercase tracking-wider text-gold-400 text-[11px]">
                  1. Date Bon Nefiscal / Dovadă Plată *
                </h4>
                <div className="border-2 border-dashed border-white/20 hover:border-gold-400/60 rounded-2xl p-6 text-center transition-colors cursor-pointer bg-white/[0.02]">
                  <Upload className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
                  <p className="font-medium text-zinc-200">Încarcă fotografia / scanul bonului primit la aparat</p>
                  <p className="text-[10px] text-zinc-400 mt-1">Format JPG, PNG sau PDF • Max 10 MB</p>
                  <input 
                    type="file" 
                    required 
                    className="hidden" 
                    id="bonUpload"
                    onChange={(e) => setFormData({...formData, bonFile: e.target.files[0]})} 
                  />
                  <label htmlFor="bonUpload" className="mt-3 inline-block px-4 py-1.5 rounded-full bg-white/10 hover:bg-gold-500 hover:text-black font-semibold cursor-pointer transition-colors">
                    {formData.bonFile ? formData.bonFile.name : 'Alege Fișier'}
                  </label>
                </div>
              </div>

              {/* DATE FACTURARE */}
              <div className="space-y-3 pt-2">
                <h4 className="font-heading font-extrabold uppercase tracking-wider text-gold-400 text-[11px]">
                  2. Date Facturare *
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 mb-1">Persoană Juridică / Fizică</label>
                    <select
                      value={formData.tipPersoana}
                      onChange={(e) => setFormData({...formData, tipPersoana: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white focus:outline-none focus:border-gold-400"
                    >
                      <option value="juridica">Persoană Juridică (Firmă / SRL / PFA)</option>
                      <option value="fizica">Persoană Fizică</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-400 mb-1">CUI / CNP *</label>
                    <input
                      type="text"
                      required
                      placeholder="RO12345678"
                      value={formData.cui}
                      onChange={(e) => setFormData({...formData, cui: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 mb-1">Denumire Companie / Nume *</label>
                    <input
                      type="text"
                      required
                      placeholder="SC Exemplu SRL"
                      value={formData.companie}
                      onChange={(e) => setFormData({...formData, companie: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 mb-1">Nr. Reg. Com. (J...)</label>
                    <input
                      type="text"
                      placeholder="J35/123/2020"
                      value={formData.regCom}
                      onChange={(e) => setFormData({...formData, regCom: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">Sediu Social / Adresă Completă *</label>
                  <input
                    type="text"
                    required
                    placeholder="Strada, Număr, Oraș, Județ"
                    value={formData.adresa}
                    onChange={(e) => setFormData({...formData, adresa: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              {/* DATE CONTACT */}
              <div className="space-y-3 pt-2">
                <h4 className="font-heading font-extrabold uppercase tracking-wider text-gold-400 text-[11px]">
                  3. Date de Contact pentru Transmitere Factură *
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 mb-1">Telefon *</label>
                    <input
                      type="tel"
                      required
                      placeholder="07xxxxxxxx"
                      value={formData.telefon}
                      onChange={(e) => setFormData({...formData, telefon: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 mb-1">Email pentru factură (PDF) *</label>
                    <input
                      type="email"
                      required
                      placeholder="contabilitate@firma.ro"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-zinc-400 hover:text-white transition-colors"
                >
                  Anulează
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full gold-button font-bold text-xs uppercase tracking-wider shadow-lg"
                >
                  Trimite Solicitarea
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
