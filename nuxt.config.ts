export default defineNuxtConfig({
  compatibilityDate: '2025-04-01',
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss'],

  // Esta configuración permite usar <Navbar /> sin prefijo aunque estén en subcarpetas
  components: [
    {
      path: '~/components',
      pathPrefix: false,   // ← Esto es lo importante
    }
  ],

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
  },

  app: {
    head: {
      title: 'A3 Travel | Viajes a México',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Agencia de viajes especializada en Cancún, Huatulco y Puerto Vallarta' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  }
})