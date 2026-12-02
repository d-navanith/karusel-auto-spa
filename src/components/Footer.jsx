import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon, TikTokIcon } from './Icons';
import { EditorialReveal } from './MotionPrimitives';

export default function Footer({ onOpenFacturare, onOpenReviews, onScrollTo }) {
  return (
    <footer className="bg-black border-t border-white/10 text-zinc-400 text-xs pt-16 pb-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Info */}
          <EditorialReveal direction="up" delay={0} distance={24} className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="/images/logo-karusel-white.png" 
                alt="KARUSEL AUTO SPA" 
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-[0_0_15px_rgba(255,42,26,0.4)] transition-transform duration-300 group-hover:scale-105" 
              />
              <div className="border-l border-white/10 pl-3 font-mono">
                <span className="block text-[8px] uppercase tracking-[0.25em] text-zinc-400">by Autoglobus</span>
                <span className="block text-[8px] uppercase tracking-[0.15em] text-[#ff2a1a] font-bold">TIMIȘOARA</span>
              </div>
            </Link>
            <p className="text-zinc-400 leading-relaxed max-w-sm text-xs">
              Centrul integrat de spălătorie și cosmetică auto de referință din Timișoara. Tehnologie automatizată germană WashTec, curățare interioară SpaHub și detailing de precizie.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://www.instagram.com/karusel.auto.spa/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a] hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(255,42,26,0.45)] transition-all duration-300"
                aria-label="Instagram Karusel Auto Spa"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://www.facebook.com/karuselautospa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a] hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(255,42,26,0.45)] transition-all duration-300"
                aria-label="Facebook Karusel Auto Spa"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://www.youtube.com/@KaruselAutoSpa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a] hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(255,42,26,0.45)] transition-all duration-300"
                aria-label="YouTube Karusel Auto Spa"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://www.tiktok.com/@karuselautospa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-[#ff2a1a] hover:border-[#ff2a1a] hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(255,42,26,0.45)] transition-all duration-300"
                aria-label="TikTok Karusel Auto Spa"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
            </div>
          </EditorialReveal>

          {/* Col 2: Navigație Pagini */}
          <EditorialReveal direction="up" delay={0.08} distance={24}>
            <h4 className="font-heading font-black text-white uppercase tracking-wider text-xs mb-4">Pagini & Secțiuni</h4>
            <ul className="space-y-2.5 font-medium">
              <li><Link to="/" className="hover:text-[#ff2a1a] transition-colors">Acasă (Home)</Link></li>
              <li><Link to="/services" className="hover:text-[#ff2a1a] transition-colors">Servicii Detaliate</Link></li>
              <li><Link to="/video" className="hover:text-[#ff2a1a] transition-colors">Video & Tehnologie</Link></li>
              <li><Link to="/gallery" className="hover:text-[#ff2a1a] transition-colors">Galerie Foto & Cazuri</Link></li>
              <li><Link to="/prices" className="hover:text-[#ff2a1a] transition-colors">Tarife & Pachete</Link></li>
              <li><Link to="/vip-card" className="hover:text-[#ff2a1a] transition-colors">Card Karusel VIP</Link></li>
              <li><Link to="/contact" className="hover:text-[#ff2a1a] transition-colors">Contact & Locație</Link></li>
              <li><button onClick={onOpenFacturare} className="hover:text-[#ff2a1a] text-[#ff2a1a] font-semibold transition-colors">Solicită Factură Fiscală</button></li>
            </ul>
          </EditorialReveal>

          {/* Col 3: Grup Autoglobus */}
          <EditorialReveal direction="up" delay={0.16} distance={24}>
            <h4 className="font-heading font-black text-white uppercase tracking-wider text-xs mb-4">Grup Autoglobus</h4>
            <ul className="space-y-2.5">
              <li><a href="https://shop.autoglobus.ro/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">Autoglobus SHOP <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
              <li><a href="https://www.citroen-timisoara.ro/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">Citroën Timișoara <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
              <li><a href="https://www.opel-timisoara.ro/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">Opel Timișoara <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
              <li><a href="https://peugeot.autoglobus.ro/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">Peugeot Timișoara <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
              <li><a href="https://www.autoglobus.ro/cariere.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">Cariere @ Karusel <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
            </ul>
          </EditorialReveal>

          {/* Col 4: Legal & ANPC */}
          <EditorialReveal direction="up" delay={0.24} distance={24}>
            <h4 className="font-heading font-black text-white uppercase tracking-wider text-xs mb-4">Informații Legale</h4>
            <ul className="space-y-2.5">
              <li><a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">ANPC - SAL <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
              <li><a href="https://www.anpc.gov.ro/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff2a1a] transition-colors inline-flex items-center gap-1">A.N.P.C. Oficial <ExternalLink className="w-3 h-3 text-zinc-600" /></a></li>
              <li><span className="text-zinc-500">Termeni & Condiții Generale</span></li>
              <li><span className="text-zinc-500">Politica de Confidențialitate</span></li>
              <li><span className="text-zinc-500">Politica Cookie (GDPR)</span></li>
            </ul>
          </EditorialReveal>
        </div>

        {/* Bottom copyright line */}
        <EditorialReveal direction="up" delay={0.1} distance={16} className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 font-mono gap-4">
          <div>
            © {new Date().getFullYear()} KARUSEL AUTO SPA • AUTOGLOBUS 2000 S.A. Toate drepturile rezervate.
          </div>
          <div className="flex items-center space-x-6">
            <span>RO 12345678</span>
            <span>J35/123/2000</span>
            <span className="text-[#ff2a1a]">TIMIȘOARA, ROMÂNIA</span>
          </div>
        </EditorialReveal>
      </div>
    </footer>
  );
}
