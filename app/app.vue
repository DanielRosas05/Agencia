<template>
  <div class="min-h-screen bg-[#0a0a0a] text-white font-sans">

    <!-- Navbar y Hero se mantienen igual (sin cambios) -->
<nav class="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10">
      <div class="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="w-11 h-11 flex items-center justify-center">
            <img src="/logo.png" alt="A3 Travel Logo" class="w-11 h-11 object-contain drop-shadow-lg">
          </div>
          <div>
            <h1 class="text-3xl font-bold tracking-tighter text-white">A3 Travel</h1>
            <p class="text-xs text-[#d4af37] -mt-1 tracking-widest">CONECTANDO DESTINOS CREANDO RECUERDOS</p>
          </div>
        </div>

        <div class="hidden md:flex items-center gap-9 text-sm font-medium">
          <a href="#" class="hover:text-[#d4af37] transition-colors">Inicio</a>
          <a href="#destinos" class="hover:text-[#d4af37] transition-colors">Destinos</a>
          <a href="#buscar" class="hover:text-[#d4af37] transition-colors">Buscar</a>
          <a href="#" class="hover:text-[#d4af37] transition-colors">Paquetes</a>
          <a href="#" class="hover:text-[#d4af37] transition-colors">Nosotros</a>
          <a href="#" class="hover:text-[#d4af37] transition-colors">Contacto</a>
        </div>

        <button class="bg-[#0f3460] hover:bg-[#1e40af] transition-all px-8 py-3.5 rounded-2xl text-sm font-semibold flex items-center gap-3 border border-[#d4af37]/30 hover:border-[#d4af37]">
          Reservar ahora <span class="text-xl">→</span>
        </button>
      </div>
    </nav>
    
        <!-- HERO SECTION CON FONDO ANIMADO -->
    <section class="relative h-screen flex items-center justify-center text-center overflow-hidden">

      <!-- Fondo animado Night Sky -->
      <NightSkyBackground class="absolute inset-0 z-0" />

      <!-- Overlay oscuro para mejorar legibilidad del texto -->
      <div class="absolute inset-0 bg-black/40 z-10"></div>

      <!-- Contenido del Hero (queda encima de todo) -->
      <div class="max-w-5xl mx-auto px-6 pt-20 relative z-20">
        <h2 class="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-none text-white">
          Descubre México<br>de forma inolvidable
        </h2>
        <p class="text-xl md:text-2xl text-zinc-300 mb-12 max-w-3xl mx-auto">
          Cancún • Huatulco • Puerto Vallarta Y Más<br>
          <span class="text-[#d4af37] font-medium">Experiencias premium con atención personalizada</span>
        </p>

        <div class="flex flex-col sm:flex-row gap-5 justify-center">
          <a 
            href="#buscar" 
            class="bg-[#0f3460] hover:bg-[#1e40af] transition-all px-10 py-5 rounded-2xl text-lg font-semibold inline-flex items-center justify-center gap-3 border border-[#d4af37]/40 hover:border-[#d4af37]"
          >
            Buscar destino
            <span class="text-2xl">🔍</span>
          </a>
          <a 
            href="#destinos" 
            class="border-2 border-white/70 hover:border-[#d4af37] hover:text-[#d4af37] transition-all px-10 py-5 rounded-2xl text-lg font-medium"
          >
            Explorar destinos
          </a>
        </div>
      </div>
    </section>
    
    <!-- === SECCIÓN BUSCAR DESTINOS === -->
    <section id="buscar" class="py-24 bg-zinc-900">
      <div class="max-w-5xl mx-auto px-6">
        <div class="text-center mb-12">
          <span class="uppercase text-teal-400 text-sm font-semibold tracking-[3px]">Datos oficiales</span>
          <h2 class="text-5xl font-bold mt-4">¿A dónde quieres ir?</h2>
          <p class="text-zinc-400 mt-3">Busca por ciudad, playa, pueblo mágico o sitio turístico usando la API de Ruteo del INEGI</p>
        </div>

        <!-- Barra de búsqueda -->
        <div class="max-w-2xl mx-auto mb-16">
          <div class="relative">
            <input
              v-model="searchTerm"
              @keyup.enter="buscarDestinos"
              type="text"
              placeholder="Ej: Cancún, Chichén Itzá, Bacalar, Taxco, San Miguel de Allende..."
              class="w-full bg-zinc-800 border border-white/10 focus:border-[#d4af37] rounded-3xl py-6 px-8 text-lg outline-none transition-all"
            >
            <button
              @click="buscarDestinos"
              class="absolute right-3 top-1/2 -translate-y-1/2 bg-[#d4af37] hover:bg-amber-400 text-black font-semibold px-10 py-4 rounded-3xl transition-all flex items-center gap-2"
            >
              Buscar <span>🔎</span>
            </button>
          </div>
          <p class="text-xs text-zinc-500 text-center mt-3">Datos proporcionados por la API Sakbé v3.1 del INEGI</p>
        </div>

        <!-- Estados -->
        <div v-if="loading" class="text-center py-20">
          <p class="text-teal-400 text-xl">Buscando en la base del INEGI...</p>
        </div>

        <div v-else-if="error" class="text-center py-12 text-red-400">
          {{ error }}
        </div>

        <!-- Resultados -->
        <div v-else-if="resultados.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="destino in resultados" :key="destino.id" 
               class="group bg-zinc-800 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300">
            <div class="h-64 bg-cover bg-center relative"
                 :style="{ backgroundImage: `url('${destino.imagen}')` }">
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            </div>
            <div class="p-8">
              <h3 class="text-2xl font-bold mb-2">{{ destino.nombre }}</h3>
              <p class="text-teal-400 text-sm mb-4">INEGI ID: {{ destino.id }}</p>
              <p class="text-zinc-400 text-sm line-clamp-3 mb-6">{{ destino.descripcion }}</p>
              
              <button @click="verDestino(destino)"
                class="w-full bg-teal-600 hover:bg-teal-500 py-4 rounded-2xl font-medium transition-colors">
                Ver experiencias en este lugar →
              </button>
            </div>
          </div>
        </div>

        <div v-else-if="searchTerm && resultados.length === 0" class="text-center py-16 text-zinc-400">
          No encontramos resultados para "<span class="text-white">{{ searchTerm }}</span>".<br>
          Intenta con otro nombre o agrega el estado (ej: "Cancún, Quintana Roo")
        </div>
      </div>
    </section>

    <!-- Resto de tu página (destinos destacados, footer, etc.) -->
  </div>
</template>
<script setup>

import { ref } from 'vue'

const searchTerm = ref('')
const resultados = ref([])
const loading = ref(false)
const error = ref(null)


const buscarDestinos = async () => {
  const term = searchTerm.value.trim()
  if (!term) {
    error.value = 'Por favor escribe un destino (ej: Cancún, Taxco, Bacalar)'
    return
  }

  loading.value = true
  error.value = null
  resultados.value = []

  console.log('🔍 Buscando:', term)

  try {
    const params = new URLSearchParams({
      buscar: term,
      type: 'json',
      num: '15',
      key: 'rJyvpude-jVnb-vgL4-YJpY-JzxkWFlgXg9Z'        // ← Reemplaza con tu token real
    })

    const response = await fetch('https://gaia.inegi.org.mx/sakbe_v3.1/buscadestino', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params
    })

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`)
    }

    const data = await response.json()
    console.log('📦 Respuesta completa INEGI:', data)

    // === ESTRUCTURA OFICIAL DEL INEGI ===
    let destinosINEGI = []

    if (data.data && Array.isArray(data.data)) {
      destinosINEGI = data.data
      console.log('✅ Usando data.data (estructura oficial)')
    } else if (Array.isArray(data)) {
      destinosINEGI = data
    } else if (data.features && Array.isArray(data.features)) {
      destinosINEGI = data.features
    }

    console.log(`📊 Destinos encontrados: ${destinosINEGI.length}`)

    if (destinosINEGI.length === 0) {
      error.value = `No se encontraron destinos para "${term}".`
      return
    }

    // Procesar resultados + imágenes
    const promesas = destinosINEGI.map(async (dest, i) => {
      const nombre = dest.nombre || `Destino ${i+1}`
      const id = dest.id_dest || dest.id || `dest-${i}`

      let imagen = `https://picsum.photos/seed/${id}/800/600`

      try {
        const unsplashQuery = encodeURIComponent(`${nombre} México`)
        const unsplashRes = await fetch(
          `https://api.unsplash.com/search/photos?query=${unsplashQuery}&per_page=1&client_id=IDsa5IKw3qQyzHo1Usq9BGUZmQ8ZPZhTKUb5Khapd7I`
        )
        const uData = await unsplashRes.json()
        if (uData.results?.[0]?.urls?.regular) {
          imagen = uData.results[0].urls.regular
        }
      } catch (e) {
        console.warn('Error Unsplash para', nombre)
      }

      return {
        id: id,
        nombre: nombre,
        descripcion: dest.descrip || dest.descripcion || `Hermoso destino en ${nombre}, México`,
        imagen: imagen
      }
    })

    resultados.value = await Promise.all(promesas)

  } catch (err) {
    console.error('❌ Error:', err)
    error.value = 'Error al conectar con el INEGI. Revisa tu token y la consola (F12).'
  } finally {
    loading.value = false
  }
}

const verDestino = (destino) => {
  alert(`Ver experiencias en: ${destino.nombre}\n\n(Aquí puedes abrir modal o cambiar de página)`)
}
</script>