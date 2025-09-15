<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { gsap } from 'gsap'
import { sermonsContent } from '@/content/sermons'

// --- Interfaces for our data shape ---
interface Sermon {
  id: string;
  title: string;
  thumbnailUrl: string;
}

// --- Reactive State Management ---
const sermons = ref<Sermon[]>([])
const selectedSermonId = ref<string | null>(null)
const isLoading = ref<boolean>(true)
const error = ref<string | null>(null)
const main = ref<HTMLElement | null>(null)
let ctx: gsap.Context;

// --- Computed Properties for a Clean Template ---
const featuredSermon = computed(() => {
  if (!selectedSermonId.value) return null
  return sermons.value.find(s => s.id === selectedSermonId.value)
})

const sermonList = computed(() => {
  return sermons.value.filter(s => s.id !== selectedSermonId.value)
})

const getYouTubeEmbedUrl = (videoId: string) => `https://www.youtube.com/embed/${videoId}`

// --- Data Fetching Logic ---
const fetchSermons = async () => {
  const channelId = 'UC-PImrft-fA-DOKr_AASi5Q';
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(feedUrl)}`;
  
  // --- CORRECT: Define XML Namespaces for robust parsing ---
  const NS_YT = 'http://www.youtube.com/xml/schemas/2015';
  const NS_MEDIA = 'http://search.yahoo.com/mrss/';

  try {
    isLoading.value = true
    error.value = null // Reset error on new fetch
    const response = await fetch(proxyUrl)
    if (!response.ok) throw new Error('Network response was not ok.')

    const data = await response.json()
    const xmlText = data.contents

    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml')
    const entries = xmlDoc.getElementsByTagName('entry')

    const fetchedSermons: Sermon[] = Array.from(entries).slice(0, 5).map(entry => {
      // --- FIX: Use getElementsByTagNameNS for correct parsing ---
      const videoId = entry.getElementsByTagNameNS(NS_YT, 'videoId')[0]?.textContent || ''
      const title = entry.getElementsByTagName('title')[0]?.textContent || 'Título indisponível'
      const mediaGroup = entry.getElementsByTagNameNS(NS_MEDIA, 'group')[0];
      const thumbnailUrl = mediaGroup?.getElementsByTagNameNS(NS_MEDIA, 'thumbnail')[0]?.getAttribute('url') || ''
      return { id: videoId, title, thumbnailUrl }
    }).filter(s => s.id && s.thumbnailUrl); // Ensure we only have valid sermon entries

    if (fetchedSermons.length > 0) {
      sermons.value = fetchedSermons
      selectedSermonId.value = fetchedSermons[0].id
    } else {
      // This will now only trigger if the feed is genuinely empty.
      throw new Error('No valid video entries found in the feed.')
    }

  } catch (err) {
    console.error('Failed to fetch sermons:', err)
    error.value = sermonsContent.fetchError
  } finally {
    isLoading.value = false
  }
}

// --- Lifecycle & Animation ---
onMounted(() => {
  fetchSermons()
  ctx = gsap.context(() => {}, main.value)
})

watch(sermons, (newSermons) => {
  if (newSermons.length > 0) {
    main.value?.ownerDocument.defaultView?.requestAnimationFrame(() => {
       ctx.add(() => {
        gsap.from('.sermon-card', {
          opacity: 0,
          y: 30,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
        })
      })
    })
  }
})
</script>

<template>
  <section id="mensagens" ref="main" class="py-24 bg-gray-50">
    <div class="container mx-auto px-6 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-6">{{ sermonsContent.title }}</h2>
      <p class="max-w-3xl mx-auto text-lg text-gray-600 mb-12">
        {{ sermonsContent.subtitle }}
      </p>

      <!-- Loading State Skeleton -->
      <div v-if="isLoading" class="max-w-4xl mx-auto">
        <div class="aspect-video w-full bg-gray-200 rounded-lg animate-pulse mb-4"></div>
        <div class="h-8 bg-gray-200 rounded-md animate-pulse w-3/4 mx-auto mb-8"></div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="i in 4" :key="i" class="space-y-2">
            <div class="aspect-video w-full bg-gray-200 rounded-lg animate-pulse"></div>
            <div class="h-4 bg-gray-200 rounded-md animate-pulse"></div>
          </div>
        </div>
      </div>
      
      <!-- Error State -->
      <div v-else-if="error" class="max-w-4xl mx-auto bg-red-100 border-l-4 border-red-500 text-red-700 p-4" role="alert">
        <p class="font-bold">Ocorreu um erro</p>
        <p>{{ error }}</p>
      </div>

      <!-- Content Loaded State -->
      <div v-else-if="featuredSermon" class="max-w-4xl mx-auto">
        <!-- Featured Video Player -->
        <div class="aspect-video w-full bg-black rounded-lg shadow-xl overflow-hidden mb-4">
          <iframe
            :key="featuredSermon.id"
            :src="getYouTubeEmbedUrl(featuredSermon.id)"
            :title="featuredSermon.title"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            class="w-full h-full"
            loading="lazy"
          ></iframe>
        </div>
        <h3 class="text-xl md:text-2xl font-bold text-agape-dark mb-2">{{ featuredSermon.title }}</h3>
        <a :href="`https://www.youtube.com/watch?v=${featuredSermon.id}`" target="_blank" class="text-agape-amber-600 hover:underline font-semibold transition-colors">
          {{ sermonsContent.watchOnYouTube }}
        </a>

        <!-- List of other videos -->
        <div v-if="sermonList.length > 0" class="mt-12 pt-8 border-t border-gray-200">
          <div class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div
              v-for="sermon in sermonList"
              :key="sermon.id"
              @click="selectedSermonId = sermon.id"
              class="sermon-card cursor-pointer group"
            >
              <div class="aspect-video w-full bg-gray-200 rounded-lg shadow-md overflow-hidden transition-transform duration-300 transform group-hover:scale-105">
                <img :src="sermon.thumbnailUrl" :alt="sermon.title" class="w-full h-full object-cover">
              </div>
              <p class="mt-2 text-sm text-gray-700 font-semibold group-hover:text-agape-amber-600 transition-colors">{{ sermon.title }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>