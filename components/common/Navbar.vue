<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10">
    <div class="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="w-11 h-11 flex items-center justify-center">
          <img src="/logo.png" alt="A3 Travel" class="w-11 h-11 object-contain">
        </div>
        <div>
          <h1 class="text-3xl font-bold tracking-tighter">A3 Travel</h1>
          <p class="text-xs text-[#d4af37] -mt-1 tracking-widest">CONECTANDO DESTINOS CREANDO RECUERDOS</p>
        </div>
      </div>

      <div class="hidden md:flex items-center gap-9 text-sm font-medium">
        <a href="#" class="hover:text-[#d4af37] transition-colors">Inicio</a>
        <a href="#destinos" class="hover:text-[#d4af37] transition-colors">Destinos</a>
        <a href="#" class="hover:text-[#d4af37] transition-colors">Paquetes</a>
        <a href="#" class="hover:text-[#d4af37] transition-colors">Nosotros</a>
        <a href="#" class="hover:text-[#d4af37] transition-colors">Contacto</a>
      </div>

      <button class="bg-[#0f3460] hover:bg-[#1e40af] transition-all px-8 py-3.5 rounded-2xl text-sm font-semibold flex items-center gap-3 border border-[#d4af37]/30">
        Reservar ahora <span class="text-xl">→</span>
      </button>
    </div>
  </nav>
</template>