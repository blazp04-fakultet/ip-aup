<script setup lang="ts">
import { ref } from 'vue'
import { LOGIN_URL, SIGNUP_URL } from '../config'

const isMenuOpen = ref(false)

const links = [
  { href: '#features', label: 'Features' },
  { href: '#models', label: 'Models' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#docs', label: 'Docs' },
]
</script>

<template>
  <header class="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Glavna navigacija">
      <div class="flex justify-between items-center py-4">
        <!-- Logo -->
        <a href="#top" class="flex items-center" @click="isMenuOpen = false">
          <div
            class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
            <span class="text-white font-bold text-lg">L</span>
          </div>
          <span class="text-xl font-bold text-white">LLMBridge</span>
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a v-for="link in links" :key="link.href" :href="link.href"
            class="text-slate-300 hover:text-white transition-colors">{{ link.label }}</a>
          <a :href="LOGIN_URL" class="text-slate-300 hover:text-white transition-colors">Prijava</a>
          <a :href="SIGNUP_URL" class="btn-primary">Get Started</a>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button type="button" @click="isMenuOpen = !isMenuOpen" class="text-slate-300 hover:text-white p-1"
            :aria-expanded="isMenuOpen" aria-controls="mobile-menu" aria-label="Izbornik">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                :d="isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div v-show="isMenuOpen" id="mobile-menu" class="md:hidden py-4 border-t border-slate-800">
        <div class="flex flex-col space-y-4">
          <a v-for="link in links" :key="link.href" :href="link.href"
            class="text-slate-300 hover:text-white transition-colors" @click="isMenuOpen = false">{{ link.label }}</a>
          <a :href="LOGIN_URL" class="text-slate-300 hover:text-white transition-colors">Prijava</a>
          <a :href="SIGNUP_URL" class="btn-primary w-full">Get Started</a>
        </div>
      </div>
    </nav>
  </header>
</template>
