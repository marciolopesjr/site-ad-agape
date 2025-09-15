<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Events from './components/Events.vue'
import Sermons from './components/Sermons.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Navbar />
  <main>
    <Hero />
    <About />
    <Events />
    <Sermons />
    <Contact />
  </main>
  <Footer />
</template>

<style scoped>
/* Podemos adicionar estilos globais para as seções aqui depois */
main section {
  padding: 4rem 1rem;
  text-align: center;
}
</style>