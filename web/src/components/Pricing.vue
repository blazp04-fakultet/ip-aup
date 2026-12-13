<script setup lang="ts">
import { SIGNUP_URL } from '../config'
</script>

<template>
  <section id="pricing" class="py-20 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Jednostavne cijene
        </h2>
        <p class="text-xl text-slate-300 max-w-2xl mx-auto">
          Počni besplatno, skaliraj kako rasteš
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <!-- Starter Plan -->
        <div class="card relative flex flex-col">
          <div class="text-center flex flex-col flex-1">
            <h3 class="text-xl font-semibold text-white mb-2">Starter</h3>
            <div class="text-3xl font-bold text-white mb-1">$0</div>
            <p class="text-slate-400 mb-6">Za početnike</p>
            
            <ul class="space-y-3 text-left mb-8 flex-1">
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                10,000 tokena/mjesec
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Svi AI modeli
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Osnovno analytics
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Email podrška
              </li>
            </ul>
            
            <a :href="SIGNUP_URL" class="btn-secondary w-full">Počni besplatno</a>
          </div>
        </div>

        <!-- Pro Plan -->
        <div class="card relative flex flex-col border-2 border-blue-500 mt-4 md:mt-0">
          <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span class="whitespace-nowrap bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
              Najpopularniji
            </span>
          </div>
          
          <div class="text-center flex flex-col flex-1">
            <h3 class="text-xl font-semibold text-white mb-2">Pro</h3>
            <div class="text-3xl font-bold text-white mb-1">$29</div>
            <p class="text-slate-400 mb-6">mjesečno</p>
            
            <ul class="space-y-3 text-left mb-8 flex-1">
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                1M tokena/mjesec
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Svi AI modeli
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Napredno analytics
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Priority podrška
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Custom rate limits
              </li>
            </ul>
            
            <a :href="SIGNUP_URL" class="btn-primary w-full">Odaberi Pro</a>
          </div>
        </div>

        <!-- Enterprise Plan -->
        <div class="card relative flex flex-col">
          <div class="text-center flex flex-col flex-1">
            <h3 class="text-xl font-semibold text-white mb-2">Enterprise</h3>
            <div class="text-3xl font-bold text-white mb-1">Custom</div>
            <p class="text-slate-400 mb-6">Za velika poduzeća</p>
            
            <ul class="space-y-3 text-left mb-8 flex-1">
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Unlimited tokeni
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Svi AI modeli
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Custom analytics
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                24/7 dedicated support
              </li>
              <li class="flex items-center text-slate-300">
                <svg class="w-5 h-5 text-green-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                SLA garantije
              </li>
            </ul>
            
            <a href="#contact" class="btn-secondary w-full">Kontaktiraj nas</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>