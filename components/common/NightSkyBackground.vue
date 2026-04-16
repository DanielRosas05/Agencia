<template>
  <div class="night-sky">
    <!-- Estrellas -->
    <div id="estrellas" class="estrellas"></div>
    
    <!-- Capa sutil de nebulosa -->
    <div class="nebula"></div>
  </div>
</template>

<style scoped>
.night-sky {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
  background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
}

.estrellas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  box-shadow: 
    501px 811px #fff,
    1450px 1324px #fff,
    1093px 1780px #fff,
    1469px 678px #fff,
    904px 741px #fff,
    1160px 781px #fff,
    1841px 1962px #fff,
    1630px 1667px #fff,
    1788px 676px #fff,
    367px 1734px #fff,
    1343px 1560px #fff,
    1283px 1142px #fff,
    /* Más estrellas para que se vea más lleno */
    250px 300px #fff,
    800px 450px #fff,
    1700px 800px #fff,
    400px 1200px #fff,
    1350px 300px #fff;
  animation: twinkle 8s infinite alternate;
}

.nebula {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 50%);
  pointer-events: none;
}

@keyframes twinkle {
  0% { opacity: 0.6; }
  100% { opacity: 1; }
}
</style>