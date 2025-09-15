<script setup lang="ts">
import { SparklesIcon, UserGroupIcon, FireIcon } from '@heroicons/vue/24/outline'
import { eventsContent } from '@/content/events'

const iconMap = {
  SparklesIcon,
  UserGroupIcon,
  FireIcon
}
</script>

<template>
  <section id="eventos" class="py-24 bg-white">
    <div class="container mx-auto px-6 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-12">{{ eventsContent.title }}</h2>
      <div class="flex flex-wrap justify-center gap-8">
        <div 
          v-for="event in eventsContent.events" 
          :key="event.title" 
          :class="{
            'bg-gray-50': !event.isFeatured,
            'bg-agape-dark text-white scale-105': event.isFeatured,
          }"
          class="rounded-lg shadow-xl p-8 w-full max-w-sm transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center"
        >
          <component :is="iconMap[event.icon]" class="h-12 w-12 text-agape-amber-500 mb-4" />
          <h3 
            class="text-2xl font-bold mb-2" 
            :class="{ 'text-agape-dark': !event.isFeatured, 'text-white': event.isFeatured }"
          >
            {{ event.title }}
          </h3>
          <p 
            class="font-semibold text-lg" 
            :class="{ 'text-gray-700': !event.isFeatured, 'text-gray-300': event.isFeatured }"
          >
            {{ event.schedule }}
          </p>
          <p 
            class="mt-4"
            :class="{ 'text-gray-500': !event.isFeatured, 'text-gray-400': event.isFeatured }"
          >
            {{ event.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>