"use client";

import { useState } from 'react';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { BCVRate } from '@/components/menu/BCVRate';
import { CategoryTabs } from '@/components/menu/CategoryTabs';
import { OrderForm } from '@/components/menu/OrderForm';
import { menuItems, MenuItem, MENU_CATEGORIES, EXCHANGE_RATE as FALLBACK_RATE } from '@/lib/menu-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Clock, Phone, Instagram, Mail, ClipboardCheck, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc } from '@/firebase';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItems, setSelectedItems] = useState<MenuItem[]>([]);
  
  const db = useFirestore();
  const bcvDocRef = doc(db, 'settings', 'bcv');
  const { data: bcvData, loading: bcvLoading } = useDoc(bcvDocRef);
  
  const currentRate = bcvData?.rate || FALLBACK_RATE;

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : selectedCategory === 'combos'
    ? menuItems.filter(item => item.category === 'combos-personales' || item.category === 'combos-familiares')
    : menuItems.filter(item => item.category === selectedCategory);

  function toggleItemSelection(item: MenuItem) {
    if (!item.isAvailable) return;
    
    setSelectedItems(prev => {
      const isAlreadySelected = prev.some(i => i.id === item.id);
      if (isAlreadySelected) {
        return prev.filter(i => i.id !== item.id);
      }
      return [...prev, item];
    });
  }

  function clearSelection() {
    setSelectedItems([]);
  }

  const locationAddress = "Estado Zulia. Municipio, San Francisco. Parroquia Domitila Flores. AV 49E B/24 de Julio";
  const locationMapUrl = "https://maps.app.goo.gl/Sm7Q5itKdG16iA959";
  const phoneContact = "584143683914";
  const emailAddress = "ESTACION18@GMAIL.COM";
  const instagramUrl = "https://www.instagram.com/estacion18fastfood?igsh=NTkwamhkbTA0dHc5";
  const logoUrl = "https://i.postimg.cc/GhJbp1QW/Post-Estacion-18-(2).png";
  const heroImageData = PlaceHolderImages.find(img => img.id === 'hero-promo');

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden w-full bg-[#0a0a0a]">
      {/* Header Fijo */}
      <header className="fixed top-0 left-0 right-0 z-[100] w-full bg-[#0a0a0a] border-b border-white/5 shadow-2xl backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 sm:h-24 flex items-center justify-between gap-2">
          <div className="flex items-center shrink-0">
            <Image 
              src={logoUrl} 
              alt="ESTACIÓN 18 LOGO" 
              width={180}
              height={70}
              unoptimized
              data-ai-hint="restaurant logo"
              priority
              className="h-12 sm:h-16 w-auto object-contain"
            />
          </div>
          
          <div className="flex items-center gap-2 sm:gap-6">
            <BCVRate currentRate={currentRate} loading={bcvLoading} />
            
            <a href="#order-section">
              <Button className="bg-primary hover:bg-primary/90 text-white font-headline font-black text-[10px] sm:text-base px-3 sm:px-8 py-3 sm:py-6 rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 uppercase tracking-tighter">
                <span>LISTA</span> 
                <span className="bg-white text-primary w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-sm font-bold">
                  {selectedItems.length}
                </span>
              </Button>
            </a>
          </div>
        </div>
      </header>

      <div className="h-20 sm:h-24" />

      <main className="flex-1 container mx-auto px-4 sm:px-8 py-8 sm:py-12 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative rounded-[1.5rem] sm:rounded-[4rem] bg-card overflow-hidden mb-12 sm:mb-20 shadow-2xl border border-white/5">
          <div className="absolute inset-0 bg-texture opacity-20" />
          
          <div className="relative z-10 p-4 sm:p-20 flex flex-row items-center gap-4 sm:gap-20">
            <div className="flex-[1.5] text-left">
              <h1 className="font-headline text-sm xs:text-2xl sm:text-7xl lg:text-8xl font-black mb-2 sm:mb-8 leading-[0.9] tracking-tighter uppercase">
                EL PUNTO <br/> 
                <span className="text-primary italic">EXACTO</span> <br/> 
                DEL SABOR
              </h1>
              
              <p className="text-[8px] xs:text-xs sm:text-xl text-muted-foreground font-medium mb-3 sm:mb-10 leading-tight sm:leading-relaxed max-w-lg normal-case">
                Disfruta de la mejor comida rápida de la zona. los mejores precios, sabor inigualable y atención de primera.
              </p>
              
              <div className="flex flex-wrap gap-2 sm:gap-6 items-center">
                <a href="#menu">
                  <Button size="lg" className="h-7 sm:h-20 px-3 sm:px-12 text-[8px] sm:text-2xl font-black rounded-md sm:rounded-[2rem] shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 uppercase">
                    VER MENÚ
                  </Button>
                </a>
                
                {selectedItems.length > 0 && (
                  <div className="bg-card/80 backdrop-blur-md px-2 sm:px-8 py-1 sm:py-4 rounded-md sm:rounded-2xl border border-primary/20 shadow-2xl flex items-center justify-between gap-1.5 sm:gap-6 animate-in slide-in-from-left-10 duration-500">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <ClipboardCheck className="text-primary h-2.5 w-2.5 sm:h-6 sm:w-6" />
                      <span className="text-[6px] sm:text-xs font-bold text-foreground uppercase tracking-widest">{selectedItems.length} OK</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={clearSelection} className="h-5 sm:h-9 text-[6px] sm:text-[10px] font-bold text-muted-foreground hover:text-destructive hover:bg-destructive/10 px-1 uppercase">
                      LIMPIAR
                    </Button>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-[120px] xs:max-w-[200px] sm:max-w-xl">
              <div className="relative group">
                <div className="absolute -inset-3 sm:-inset-10 bg-primary/20 rounded-full blur-[15px] sm:blur-[100px] opacity-40 animate-pulse-subtle" />
                <div className="relative aspect-square sm:aspect-video rounded-xl sm:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl rotate-2 group-hover:rotate-0 transition-all duration-700">
                  <Image 
                    src={heroImageData?.imageUrl || 'https://i.postimg.cc/85qhKvf2/Post-Estacion-18.png'} 
                    alt="ESTACIÓN 18 HERO" 
                    fill
                    unoptimized
                    data-ai-hint="food promo"
                    className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section - Siempre 2 columnas */}
        <section id="menu" className="mb-20 sm:mb-28 scroll-mt-28">
          <div className="text-center mb-10 sm:mb-14">
            <h3 className="font-headline text-3xl sm:text-6xl font-bold mb-3 uppercase tracking-tighter">NUESTRO MENÚ</h3>
            <p className="text-[11px] sm:text-base font-bold text-primary tracking-wide uppercase mb-4">
              Consulta el precio en Bs a la tasa de cambio del día
            </p>
            <div className="w-16 sm:w-24 h-1.5 sm:h-2.5 bg-primary mx-auto rounded-full mb-8 sm:mb-12" />
            <CategoryTabs onCategoryChange={setSelectedCategory} />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-12">
            {selectedCategory === 'all' ? (
              MENU_CATEGORIES.map((cat) => {
                const items = menuItems.filter(i => i.category === cat.id);
                if (items.length === 0) return null;
                return (
                  <div key={cat.id} className="contents">
                    <div className="col-span-2 pt-6 pb-2 sm:pt-10 sm:pb-4 first:pt-0">
                      <div className="flex items-center gap-3">
                        <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-primary/40" />
                        <h4 className="font-headline font-black text-xs sm:text-2xl uppercase tracking-wider text-primary text-center">
                          {cat.name}
                        </h4>
                        <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-primary/40" />
                      </div>
                    </div>
                    {items.map((item) => (
                      <MenuItemCard 
                        key={item.id} 
                        item={item} 
                        isSelected={selectedItems.some(i => i.id === item.id)}
                        onSelect={() => toggleItemSelection(item)}
                        exchangeRate={currentRate}
                      />
                    ))}
                  </div>
                );
              })
            ) : selectedCategory === 'combos' ? (
              MENU_CATEGORIES.filter(c => c.id === 'combos-personales' || c.id === 'combos-familiares').map((cat) => {
                const items = menuItems.filter(i => i.category === cat.id);
                if (items.length === 0) return null;
                return (
                  <div key={cat.id} className="contents">
                    <div className="col-span-2 pt-6 pb-2 sm:pt-10 sm:pb-4 first:pt-0">
                      <div className="flex items-center gap-3">
                        <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-primary/40" />
                        <h4 className="font-headline font-black text-xs sm:text-2xl uppercase tracking-wider text-primary text-center">
                          {cat.name}
                        </h4>
                        <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-primary/40" />
                      </div>
                    </div>
                    {items.map((item) => (
                      <MenuItemCard 
                        key={item.id} 
                        item={item} 
                        isSelected={selectedItems.some(i => i.id === item.id)}
                        onSelect={() => toggleItemSelection(item)}
                        exchangeRate={currentRate}
                      />
                    ))}
                  </div>
                );
              })
            ) : (
              filteredItems.map((item) => (
                <MenuItemCard 
                  key={item.id} 
                  item={item} 
                  isSelected={selectedItems.some(i => i.id === item.id)}
                  onSelect={() => toggleItemSelection(item)}
                  exchangeRate={currentRate}
                />
              ))
            )}
          </div>
        </section>

        {/* Order Section */}
        <section id="order-section" className="mb-20 sm:mb-28 scroll-mt-28">
          <div className="bg-card rounded-[2rem] sm:rounded-[5rem] p-4 sm:p-20 border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-primary/10 blur-[80px] sm:blur-[120px] -mr-32 -mt-32 sm:-mr-48 sm:-mt-48 rounded-full" />
            <div className="text-center mb-10 sm:mb-16 relative z-10">
              <h3 className="font-headline text-2xl sm:text-6xl font-bold mb-4 uppercase tracking-tighter">TU SELECCIÓN</h3>
            </div>
            <div className="max-w-2xl mx-auto">
              <OrderForm selectedItems={selectedItems} exchangeRate={currentRate} />
            </div>
          </div>
        </section>

        {/* Info Section - Forzada a 2 columnas simétricas en PC y Teléfono */}
        <section className="grid grid-cols-2 gap-3 sm:gap-10 mb-20">
          {/* Ubicación */}
          <a 
            href={locationMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card p-4 sm:p-10 rounded-[1.2rem] sm:rounded-[3rem] border border-white/5 flex flex-col items-center text-center shadow-2xl hover:border-primary/40 transition-all duration-300 group col-span-1"
          >
            <div className="bg-primary/10 p-2.5 sm:p-6 rounded-[1rem] sm:rounded-[2rem] mb-3 sm:mb-8 ring-2 ring-primary/10 group-hover:scale-110 transition-transform">
              <MapPin className="h-5 w-5 sm:h-10 sm:w-10 text-primary" />
            </div>
            <h4 className="font-headline text-xs sm:text-3xl font-bold mb-2 uppercase">UBICACIÓN</h4>
            <p className="text-muted-foreground text-[8px] sm:text-base leading-tight font-medium mb-3 uppercase tracking-wide line-clamp-3">{locationAddress}</p>
            <div className="flex items-center gap-1 text-primary text-[8px] sm:text-xs font-black uppercase tracking-widest mt-auto group-hover:gap-2 transition-all">
              MAPA <ExternalLink className="h-3 w-3" />
            </div>
          </a>

          {/* Contacto */}
          <div className="bg-card p-4 sm:p-10 rounded-[1.2rem] sm:rounded-[3rem] border border-white/5 flex flex-col items-center text-center shadow-2xl hover:border-primary/40 transition-all duration-300 group col-span-1">
            <div className="bg-primary/10 p-2.5 sm:p-6 rounded-[1rem] sm:rounded-[2rem] mb-3 sm:mb-8 ring-2 ring-primary/10 group-hover:scale-110 transition-transform">
              <Phone className="h-5 w-5 sm:h-10 sm:w-10 text-primary" />
            </div>
            <h4 className="font-headline text-xs sm:text-3xl font-bold mb-2 uppercase">CONTACTO</h4>
            <p className="text-muted-foreground text-[9px] sm:text-xl font-black mb-4 uppercase">+{phoneContact}</p>
            <a href={`https://wa.me/${phoneContact}`} target="_blank" rel="noopener noreferrer" className="mt-auto w-full">
              <Button variant="outline" className="w-full rounded-lg sm:rounded-2xl border-primary text-primary hover:bg-primary hover:text-white px-2 h-8 sm:h-14 text-[8px] sm:text-sm font-headline font-bold uppercase tracking-wider transition-all">
                WHATSAPP
              </Button>
            </a>
          </div>

          {/* Horario */}
          <div className="bg-card p-4 sm:p-10 rounded-[1.2rem] sm:rounded-[3rem] border border-white/5 flex flex-col items-center shadow-2xl hover:border-primary/40 transition-all duration-300 col-span-2">
            <div className="bg-primary/10 p-2.5 sm:p-6 rounded-[1rem] sm:rounded-[2rem] mb-3 sm:mb-8 ring-2 ring-primary/10">
              <Clock className="h-5 w-5 sm:h-10 sm:w-10 text-primary" />
            </div>
            <h4 className="font-headline text-xs sm:text-3xl font-bold mb-4 sm:mb-8 uppercase">HORARIO</h4>
            <div className="text-muted-foreground text-[9px] sm:text-base flex flex-col gap-2 sm:gap-4 w-full max-w-2xl">
              {[
                { day: "MARTES", time: "6PM-11PM" },
                { day: "MIÉRCOLES", time: "6PM-11PM" },
                { day: "JUEVES", time: "6PM-11PM" },
                { day: "VIERNES", time: "6PM-12AM" },
                { day: "SÁBADO", time: "6PM-12AM" },
                { day: "DOMINGO", time: "6PM-11PM" }
              ].map((h) => (
                <div key={h.day} className="flex justify-between items-center border-b border-white/5 pb-1 sm:pb-3">
                  <span className="font-bold text-foreground uppercase tracking-widest">{h.day}</span>
                  <span className="text-primary font-black uppercase tracking-widest">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/5 py-10 sm:py-16 mt-12 sm:mt-20">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="flex flex-row justify-between items-center gap-2">
            <div className="flex-1 flex justify-start">
              <Image 
                src={logoUrl} 
                alt="ESTACIÓN 18 LOGO" 
                width={150} 
                height={60} 
                unoptimized
                data-ai-hint="restaurant logo"
                className="h-7 sm:h-14 w-auto object-contain" 
              />
            </div>

            <div className="flex-1 flex justify-center gap-3 sm:gap-8">
              <a href={`mailto:${emailAddress}`} className="text-muted-foreground hover:text-primary transition-all p-2 sm:p-3 bg-white/5 rounded-lg sm:rounded-2xl border border-white/5">
                <Mail className="h-4 w-4 sm:h-7 sm:w-7" />
              </a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-all p-2 sm:p-3 bg-white/5 rounded-lg sm:rounded-2xl border border-white/5">
                <Instagram className="h-4 w-4 sm:h-7 sm:w-7" />
              </a>
            </div>

            <div className="flex-1 flex flex-col items-end text-right">
              <p className="text-[6px] sm:text-[11px] font-black text-muted-foreground uppercase tracking-widest leading-none whitespace-nowrap">
                © 2024 ESTACIÓN 18 FAST FOOD
              </p>
              <p className="text-[5px] sm:text-[9px] text-muted-foreground/40 mt-1 uppercase tracking-[0.2em] leading-none whitespace-nowrap">
                EL PUNTO EXACTO DEL SABOR
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
