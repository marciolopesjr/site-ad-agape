<script setup lang="ts">
import { HeartIcon, UserGroupIcon, GlobeAltIcon } from '@heroicons/vue/24/outline'
import { aboutContent } from '@/content/about'

// This maps the string from our content file to the actual imported component
const iconMap = {
  HeartIcon,
  UserGroupIcon,
  GlobeAltIcon,
}
</script>

<template>
  <section id="sobre" class="py-24 bg-gray-50">
    <div class="container mx-auto px-6 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{{ aboutContent.title }}</h2>
      <p class="max-w-3xl mx-auto text-lg text-gray-600 mb-16">
        {{ aboutContent.subtitle }}
      </p>
      <div class="grid md:grid-cols-3 gap-12">
        <div v-for="pillar in aboutContent.pillars" :key="pillar.title" class="flex flex-col items-center">
          <div class="bg-agape-amber-500 text-white rounded-full p-5 mb-4">
            <component :is="iconMap[pillar.icon]" class="h-10 w-10" />
          </div>
          <h3 class="text-2xl font-bold text-gray-800 mb-2">{{ pillar.title }}</h3>
          <p class="text-gray-600">{{ pillar.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>