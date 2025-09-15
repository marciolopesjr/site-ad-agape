<script setup lang="ts">
import { MapPinIcon, ClockIcon } from '@heroicons/vue/24/solid'
import InstagramIcon from './icons/InstagramIcon.vue'
import YouTubeIcon from './icons/YouTubeIcon.vue'
import { siteContent } from '@/content/site'
import { contactContent } from '@/content/contact'
import { footerContent } from '@/content/footer'

const instagramLink = siteContent.socials.find(s => s.name === 'Instagram')?.url
const youtubeLink = siteContent.socials.find(s => s.name === 'YouTube')?.url

interface InfoBlock {
    icon: string
    details: string
}

interface ContactContent {
    infoBlocks: InfoBlock[]
}

const addressInfo: InfoBlock | undefined = contactContent.infoBlocks.find(
    (block: InfoBlock) => block.icon === 'MapPinIcon'
)
const scheduleInfo: InfoBlock | undefined = contactContent.infoBlocks.find(
    (block: InfoBlock) => block.icon === 'ClockIcon'
)
</script>

<template>
  <footer class="bg-agape-dark text-gray-300 pt-16 pb-8">
    <div class="container mx-auto px-6">
      <div class="grid lg:grid-cols-3 gap-12 text-center lg:text-left">

        <!-- Coluna 1: Logo e Tagline -->
        <div class="flex flex-col items-center lg:items-start">
          <img src="/src/assets/logo_agape.jpg" alt="AD Ágape Logo" class="h-16 mb-4">
          <h3 class="text-white text-2xl font-bold">{{ siteContent.churchName }}</h3>
          <p class="mt-2 text-lg text-gray-400">{{ siteContent.tagline }}</p>
        </div>

        <!-- Coluna 2: Informações de Contato -->
        <div class="flex flex-col items-center lg:items-start space-y-4">
          <h4 class="text-white font-bold text-xl mb-2 uppercase tracking-wider">{{ footerContent.visitUs }}</h4>
          <div v-if="addressInfo" class="flex items-center text-left">
            <MapPinIcon class="h-8 w-8 text-agape-amber-500 mr-3 flex-shrink-0" />
            <!-- Using a whitespace-pre-line to handle line breaks elegantly -->
            <span class="whitespace-pre-line">{{ addressInfo.details.replace(', ', ',\n') }}</span>
          </div>
          <div v-if="scheduleInfo" class="flex items-center">
            <ClockIcon class="h-8 w-8 text-agape-amber-500 mr-3 flex-shrink-0" />
            <span>{{ scheduleInfo.details }}</span>
          </div>
        </div>

        <!-- Coluna 3: Redes Sociais -->
        <div class="flex flex-col items-center lg:items-start">
          <h4 class="text-white font-bold text-xl mb-4 uppercase tracking-wider">{{ footerContent.connectWithUs }}</h4>
          <div class="flex space-x-6">
            <a v-if="instagramLink" :href="instagramLink" target="_blank" class="text-gray-400 hover:text-agape-amber-500 transition-transform duration-300 transform hover:-translate-y-1">
              <InstagramIcon class="h-8 w-8" />
            </a>
            <a v-if="youtubeLink" :href="youtubeLink" target="_blank" class="text-gray-400 hover:text-agape-amber-500 transition-transform duration-300 transform hover:-translate-y-1">
              <YouTubeIcon class="h-8 w-8" />
            </a>
          </div>
        </div>

      </div>
      
      <!-- Linha de Copyright -->
      <div class="mt-12 pt-8 border-t border-gray-700 text-center text-gray-500">
        <p>&copy; {{ new Date().getFullYear() }} {{ footerContent.copyright }}</p>
      </div>
    </div>
  </footer>
</template>