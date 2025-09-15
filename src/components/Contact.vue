<script setup lang="ts">
import { MapPinIcon, ClockIcon, UserGroupIcon } from '@heroicons/vue/24/outline' // Switched to outline for style matching
import InstagramIcon from './icons/InstagramIcon.vue'
import YouTubeIcon from './icons/YouTubeIcon.vue'
import { contactContent } from '@/content/contact'
import { siteContent } from '@/content/site'

const instagramLink = siteContent.socials.find(s => s.name === 'Instagram')?.url
const youtubeLink = siteContent.socials.find(s => s.name === 'YouTube')?.url

const iconMap = {
  MapPinIcon,
  ClockIcon,
  UserGroupIcon,
}
</script>

<template>
  <section id="contato" class="py-24 bg-white">
    <div class="container mx-auto px-6">
      <!-- Cabeçalho da Seção -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold text-agape-dark">{{ contactContent.title }}</h2>
        <p class="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
          {{ contactContent.subtitle }}
        </p>
      </div>

      <!-- Grid Principal (Info + Mapa) -->
      <div class="grid lg:grid-cols-2 gap-12 items-start">

        <!-- Coluna Esquerda: Informações de Contato -->
        <div class="bg-gray-50 p-8 rounded-lg shadow-xl">
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">{{ contactContent.header }}</h3>
          
          <div class="space-y-6">
            <!-- Bloco de Informações Dinâmico -->
            <div v-for="block in contactContent.infoBlocks" :key="block.title" class="flex items-center gap-4">
              <div class="flex-shrink-0 bg-agape-amber-500/20 text-agape-amber-600 rounded-full p-3">
                <component :is="iconMap[block.icon]" class="h-6 w-6" />
              </div>
              <div>
                <h4 class="font-bold text-agape-dark">{{ block.title }}</h4>
                <p class="text-gray-600">{{ block.details }}</p>
              </div>
            </div>

            <!-- Bloco de Redes Sociais -->
            <div class="pt-6 mt-6 border-t border-gray-200 flex flex-col items-center">
              <h4 class="font-bold text-agape-dark mb-4">{{ contactContent.socialsHeader }}</h4>
              <div class="flex space-x-4">
                <a v-if="instagramLink" :href="instagramLink" target="_blank" class="text-gray-500 hover:text-agape-amber-500 transition-colors duration-300">
                  <InstagramIcon class="h-7 w-7" />
                </a>
                <a v-if="youtubeLink" :href="youtubeLink" target="_blank" class="text-gray-500 hover:text-agape-amber-500 transition-colors duration-300">
                  <YouTubeIcon class="h-7 w-7" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Coluna Direita: Mapa -->
        <div class="w-full h-96 lg:h-full rounded-lg shadow-xl overflow-hidden">
          <iframe 
            :src="contactContent.mapUrl"
            class="w-full h-full border-0" 
            allowfullscreen="false" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>

      </div>
    </div>
  </section>
</template>