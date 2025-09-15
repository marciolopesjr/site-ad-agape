<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/solid'
import InstagramIcon from './icons/InstagramIcon.vue'
import YouTubeIcon from './icons/YouTubeIcon.vue'
import { navigationContent } from '@/content/navigation'
import { siteContent } from '@/content/site'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
isScrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const closeMenu = () => {
isMobileMenuOpen.value = false
}

const instagramLink = siteContent.socials.find(s => s.name === 'Instagram')?.url
const youtubeLink = siteContent.socials.find(s => s.name === 'YouTube')?.url
</script>
<template>
<header
  :class="{ 'bg-transparent text-white': !isScrolled, 'bg-white text-gray-800 shadow-lg': isScrolled }"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out"
>
<div class="container mx-auto px-6 py-4 flex justify-between items-center">
<a href="#" class="flex items-center space-x-2">
<img :src="isScrolled ? '/logo-agape-dark.png' : '/logo-agape-light.png'" alt="AD Ágape Logo" class="h-10 transition-all duration-300" />
<span :class="{ 'text-gray-800': isScrolled, 'text-white': !isScrolled }" class="font-bold text-xl tracking-wider">AD ÁGAPE</span>
</a>

  <!-- Navegação para Desktop -->
  <nav class="hidden md:flex space-x-8 items-center">
    <a 
      v-for="link in navigationContent.links" 
      :key="link.href" 
      :href="link.href" 
      :class="{ 'hover:text-agape-amber-500': isScrolled, 'hover:text-gray-200': !isScrolled }" 
      class="font-semibold transition-colors duration-300"
    >
      {{ link.text }}
    </a>
    
    <!-- Ícones de Redes Sociais no Desktop -->
    <div class="flex items-center space-x-4 pl-4 border-l" :class="isScrolled ? 'border-gray-200' : 'border-gray-400'">
      <a v-if="instagramLink" :href="instagramLink" target="_blank" :class="{ 'hover:text-agape-amber-500': isScrolled, 'hover:text-gray-200': !isScrolled }" class="transition-colors duration-300">
        <InstagramIcon class="h-6 w-6" />
      </a>
      <a v-if="youtubeLink" :href="youtubeLink" target="_blank" :class="{ 'hover:text-agape-amber-500': isScrolled, 'hover:text-gray-200': !isScrolled }" class="transition-colors duration-300">
        <YouTubeIcon class="h-6 w-6" />
      </a>
    </div>

    <a :href="navigationContent.cta.href" class="bg-agape-amber-500 hover:bg-agape-amber-600 text-white font-semibold py-2 px-5 rounded-full transition-transform duration-300 transform hover:scale-105">
      {{ navigationContent.cta.text }}
    </a>
  </nav>

  <!-- Botão do Menu Mobile -->
  <div class="md:hidden">
    <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="focus:outline-none"><Bars3Icon v-if="!isMobileMenuOpen" class="h-8 w-8" /><XMarkIcon v-else class="h-8 w-8" /></button>
  </div>
</div>

<!-- Menu Mobile -->
<transition enter-active-class="transition-opacity ease-in-out duration-300" enter-from-class="opacity-0" enter-to-class="opacity-100" leave-active-class="transition-opacity ease-in-out duration-300" leave-from-class="opacity-100" leave-to-class="opacity-0">
  <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 bg-agape-dark/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
    <div class="flex flex-col items-center space-y-8">
      <a v-for="link in navigationContent.links" :key="link.href" :href="link.href" @click="closeMenu" class="text-white text-3xl font-bold">{{ link.text }}</a>
      <a :href="navigationContent.cta.href" @click="closeMenu" class="text-agape-amber-500 text-3xl font-bold mt-4">{{ navigationContent.cta.text }}</a>
    </div>
    
    <!-- Ícones de Redes Sociais no Mobile -->
    <div class="absolute bottom-16 flex space-x-8">
      <a v-if="instagramLink" :href="instagramLink" target="_blank" class="text-white hover:text-agape-amber-500 transition-colors duration-300">
        <InstagramIcon class="h-8 w-8" />
      </a>
      <a v-if="youtubeLink" :href="youtubeLink" target="_blank" class="text-white hover:text-agape-amber-500 transition-colors duration-300">
        <YouTubeIcon class="h-8 w-8" />
      </a>
    </div>

    <button @click="isMobileMenuOpen = false" class="absolute top-6 right-6 text-white"><XMarkIcon class="h-10 w-10" /></button>
  </div>
</transition>
</header>
</template>