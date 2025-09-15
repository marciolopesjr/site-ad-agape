<script setup lang="ts">
import { ChevronDownIcon } from '@heroicons/vue/24/solid'
import { heroContent } from '@/content/hero'
</script>

<template>
  <section id="hero" class="relative h-screen flex flex-col items-center justify-center text-white overflow-hidden">
    
    <!-- 1. Vídeo de Fundo -->
    <video 
      autoplay 
      loop 
      muted 
      playsinline 
      class="absolute z-0 w-auto min-w-full min-h-full max-w-none"
    >
      <source src="/src/assets/video_hero.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>

    <!-- 2. Overlay para Contraste -->
    <div class="absolute inset-0 bg-black/60 z-10"></div>

    <!-- 3. Conteúdo Central -->
    <div class="relative z-20 text-center px-6">
      <span class="text-agape-amber-500 font-semibold tracking-widest uppercase">
        {{ heroContent.tagline }}
      </span>
      
      <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold mt-4 mb-6 drop-shadow-2xl">
        {{ heroContent.title }}
      </h1>

      <p class="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10">
        {{ heroContent.subtitle }}
      </p>

      <!-- 4. Botões de Chamada para Ação (CTAs) -->
      <div class="flex justify-center items-center gap-4 flex-wrap">
        <a :href="heroContent.ctaPrimary.href" class="bg-agape-amber-500 hover:bg-agape-amber-600 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 transform hover:scale-105">
          {{ heroContent.ctaPrimary.text }}
        </a>
        <a :href="heroContent.ctaSecondary.href" class="border-2 border-white text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-white hover:text-agape-dark">
          {{ heroContent.ctaSecondary.text }}
        </a>
      </div>
    </div>

    <!-- 5. Indicador de Scroll Down -->
    <div class="absolute bottom-10 z-20">
      <a href="#sobre">
        <ChevronDownIcon class="h-10 w-10 text-white animate-bounce" />
      </a>
    </div>

  </section>
</template>

<style scoped>
video {
  object-fit: cover;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>