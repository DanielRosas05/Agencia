<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode?: number
    message?: string
  }
}>()

const is404 = computed(() => props.error?.statusCode === 404 || !props.error?.statusCode)


const reloadPage = () => {
  reloadNuxtApp()   
}
</script>

<template>
  <div class="matrix-error">
    <div class="matrix-rain"></div>

    <div class="error-content">
      <h1 class="glitch" data-text="ERROR">
        {{ is404 ? '404' : 'SYSTEM FAILURE' }}
      </h1>   

      <p class="message">
        {{ is404 
          ? 'PÁGINA NO ENCONTRADA... Has caído fuera de la red.' 
          : props.error?.message || 'Algo se rompió en la Matrix.' 
        }}
      </p>

      <p class="code">
        Código: {{ props.error?.statusCode || 'UNKNOWN' }}
      </p>

      <div class="actions">
        <!-- Opción 1: Usar router (más seguro y recomendado en Nuxt) -->
        <button @click="$router.push('/')">VOLVER A LA REALIDAD</button>

        <!-- Opción 2: Reload solo en cliente -->
        <button @click="reloadPage">REINICIAR SIMULACIÓN</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.matrix-error {
  position: fixed;
  inset: 0;
  background: #000;
  color: #0f0;
  font-family: 'Courier New', Courier, monospace;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.matrix-rain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: 
    linear-gradient(to bottom, #000, #000 50%, transparent),
    repeating-linear-gradient(
      to right,
      transparent 0 1.8%,
      #0f03 2%,
      #0f0 2.1%,
      #0f0 2.4%,
      transparent 2.5%
    );
  background-size: 100% 200%, 3.5px 100%;
  animation: rain-fall 18s linear infinite;
  opacity: 0.7;
}

@keyframes rain-fall {
  0% { background-position: 0 0, 0 0; }
  100% { background-position: 0 200%, 0 100vh; }
}


.error-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
  padding: 2rem;
}

.glitch {
  font-size: 7rem;
  font-weight: bold;
  color: #0f0;
  text-shadow: 0 0 8px #0f0, 0 0 16px #0f0, 0 0 32px #0f0;
  animation: glitch 1.8s infinite;
}

@keyframes glitch {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-4px, 4px); }
  40% { transform: translate(4px, -4px); }
  60% { transform: translate(-4px, 4px); }
  80% { transform: translate(4px, -4px); }
}

.message, .code {
  font-size: 1.6rem;
  margin: 1.2rem 0;
  text-shadow: 0 0 4px #0f0;
}

.actions button {
  background: transparent;
  border: 2px solid #0f0;
  color: #0f0;
  padding: 0.9rem 1.8rem;
  margin: 0.8rem;
  font-size: 1.3rem;
  cursor: pointer;
  transition: 0.3s;
}

.actions button:hover {
  background: #0f08;
  box-shadow: 0 0 15px #0f0;
}
</style>