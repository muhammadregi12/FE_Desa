<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-cyan-100 overflow-x-hidden">
    <!-- Fixed Navigation -->
    <nav ref="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" :class="{
      'backdrop-blur-xl bg-white/90 border-b border-gray-200/50 shadow-lg': isScrolled,
      'backdrop-blur-md bg-white/70': !isScrolled && !showMobileMenu
    }">
      <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center">
          <!-- Logo with animation -->
          <div class="flex items-center space-x-3 group cursor-pointer" @click="$router.push('/')">
            <div class="relative">
              <div class="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-green-600 p-2 rounded-full shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div class="absolute -inset-1 bg-emerald-500/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div>
              <h1 class="text-2xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 text-transparent bg-clip-text animate-gradient bg-300%">
                SIDESA
              </h1>
              <p class="text-xs text-gray-600">Sistem Digital Pelayanan Desa</p>
            </div>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-1">
            <a v-for="(item, index) in navItems" 
               :key="index"
               :href="item.href" 
               class="relative px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium transition-all duration-200 group"
               @mouseenter="hoveredNav = index"
               @mouseleave="hoveredNav = null">
              <span class="relative z-10 flex items-center">
                {{ item.text }}
                <svg v-if="item.submenu" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1 transform transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              <div class="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-emerald-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              
              <!-- Submenu Dropdown -->
              <div v-if="item.submenu && hoveredNav === index" 
                   class="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-dropdown">
                <div class="py-2">
                  <a v-for="(subItem, subIndex) in item.submenu" 
                     :key="subIndex"
                     :href="subItem.href" 
                     class="flex items-center px-4 py-3 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-200 group/sub">
                    <div class="w-2 h-2 bg-emerald-500 rounded-full mr-3 transform scale-0 group-hover/sub:scale-100 transition-transform duration-200"></div>
                    <span class="transform translate-x-0 group-hover/sub:translate-x-2 transition-transform duration-200">{{ subItem.text }}</span>
                  </a>
                </div>
              </div>
            </a>
          </div>

          <!-- Auth Buttons -->
          <div class="flex items-center space-x-3">
            <router-link 
              to="/login" 
              class="relative px-4 py-2 text-emerald-600 font-medium hover:text-emerald-700 transition duration-200 overflow-hidden group"
            >
              <span class="relative z-10">Masuk</span>
              <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-green-500/5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </router-link>
            <router-link 
              to="/register" 
              class="relative px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span class="relative z-10">Daftar</span>
              <div class="absolute inset-0 bg-gradient-to-r from-emerald-700 to-green-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-emerald-500 to-teal-500 transition-opacity duration-300"></div>
            </router-link>
          </div>

          <!-- Mobile Menu Button -->
          <button 
            @click="toggleMobileMenu"
            class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 relative"
            :class="{ 'text-emerald-600': showMobileMenu }"
          >
            <svg v-if="!showMobileMenu" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu with enhanced animations -->
      <transition
        enter-active-class="transition-all duration-500 ease-out"
        leave-active-class="transition-all duration-300 ease-in"
        enter-from-class="opacity-0 max-h-0 -translate-y-5"
        enter-to-class="opacity-100 max-h-screen translate-y-0"
        leave-from-class="opacity-100 max-h-screen translate-y-0"
        leave-to-class="opacity-0 max-h-0 -translate-y-5"
      >
        <div v-if="showMobileMenu" class="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/50 shadow-xl">
          <div class="px-4 py-3 space-y-1">
            <a 
              v-for="(item, index) in navItems" 
              :key="index"
              :href="item.href" 
              class="block px-4 py-4 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 transform hover:translate-x-2"
              :style="{ animationDelay: `${index * 50}ms` }"
              @click="showMobileMenu = false"
            >
              <div class="flex items-center justify-between">
                <span class="font-medium">{{ item.text }}</span>
                <svg v-if="item.submenu" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
            
            <!-- Mobile Auth Buttons -->
            <div class="pt-4 mt-4 border-t border-gray-200/50 space-y-3">
              <router-link 
                to="/login" 
                class="block px-4 py-3 text-center text-emerald-600 font-medium border-2 border-emerald-600/30 rounded-xl hover:bg-emerald-50 transition-all duration-300 transform hover:scale-[1.02]"
                @click="showMobileMenu = false"
              >
                Masuk
              </router-link>
              <router-link 
                to="/register" 
                class="block px-4 py-3 text-center text-white font-medium bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
                @click="showMobileMenu = false"
              >
                Daftar
              </router-link>
            </div>
          </div>
        </div>
      </transition>
    </nav>

    <!-- Add padding for fixed navbar -->
    <div :style="{ paddingTop: navbarHeight + 'px' }">
      <!-- Hero Section -->
      <section class="relative overflow-hidden">
        <!-- Enhanced Animated Background -->
        <div class="absolute inset-0">
          <!-- Floating orbs -->
          <div class="absolute top-0 left-1/4 w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"></div>
          <div class="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow animation-delay-2000"></div>
          <div class="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow animation-delay-4000"></div>
          
          <!-- Animated grid lines -->
          <div class="absolute inset-0 opacity-10">
            <div class="absolute inset-0" style="background-image: linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px); background-size: 50px 50px;"></div>
          </div>
          
          <!-- Enhanced floating particles -->
          <div class="absolute inset-0">
            <div v-for="i in 30" :key="i" 
                 class="absolute rounded-full"
                 :class="particleClasses[i % particleClasses.length]"
                 :style="{
                   left: `${Math.random() * 100}%`,
                   top: `${Math.random() * 100}%`,
                   animation: `float ${3 + Math.random() * 4}s infinite ease-in-out`,
                   animationDelay: `${Math.random() * 5}s`
                 }">
            </div>
          </div>

          <!-- Pulsing rings -->
          <div class="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div class="w-64 h-64 border-4 border-emerald-400/20 rounded-full animate-ping-ring"></div>
            <div class="w-64 h-64 border-4 border-blue-400/20 rounded-full animate-ping-ring animation-delay-1000"></div>
            <div class="w-64 h-64 border-4 border-cyan-400/20 rounded-full animate-ping-ring animation-delay-2000"></div>
          </div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
          <div class="text-center">
            <!-- Animated Title with typing effect -->
            <div class="mb-8">
              <h1 class="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <span class="block opacity-0 animate-fade-in-up animation-delay-200">Pelayanan Surat Desa</span>
                <span class="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 opacity-0 animate-fade-in-up animation-delay-400">
                  Digital & Terpadu
                </span>
              </h1>
            </div>
            
            <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-12 opacity-0 animate-fade-in-up animation-delay-600">
              Ajukan surat administrasi desa secara online, pantau status pengajuan, dan terima notifikasi real-time. 
              Semua dalam satu platform yang mudah digunakan.
            </p>

            <!-- Enhanced CTA Buttons -->
            <div class="flex flex-col sm:flex-row justify-center gap-6 mb-20">
              <router-link 
                to="/register" 
                class="relative px-10 py-5 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl overflow-hidden group shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 opacity-0 animate-fade-in-up animation-delay-800"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-emerald-700 to-green-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                <div class="relative z-10 flex items-center justify-center text-lg font-bold">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 mr-3 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  Daftar Sekarang Gratis
                </div>
                <div class="absolute inset-0 border-2 border-emerald-400/30 rounded-2xl transform scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
                <!-- Sparkle effect -->
                <div class="absolute inset-0 overflow-hidden">
                  <div class="absolute top-0 left-0 w-4 h-4 bg-white/50 rounded-full animate-sparkle"></div>
                  <div class="absolute top-1/4 right-1/4 w-3 h-3 bg-white/50 rounded-full animate-sparkle animation-delay-300"></div>
                  <div class="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white/50 rounded-full animate-sparkle animation-delay-600"></div>
                </div>
              </router-link>
              
              <router-link 
                to="/login" 
                class="relative px-10 py-5 bg-white/80 backdrop-blur-sm text-emerald-600 border-2 border-emerald-600/30 rounded-2xl overflow-hidden group shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 opacity-0 animate-fade-in-up animation-delay-1000"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-emerald-50 to-green-50 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                <div class="relative z-10 flex items-center justify-center text-lg font-bold">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 mr-3 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 013 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Masuk ke Akun
                </div>
                <!-- Glowing border effect -->
                <div class="absolute -inset-0.5 bg-gradient-to-r from-emerald-400 to-green-400 rounded-2xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>
              </router-link>
            </div>

            <!-- Animated Stats with counter -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div v-for="(stat, index) in stats" 
                   :key="index"
                   class="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                   :style="{ animationDelay: `${1200 + index * 200}ms` }">
                <div class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 mb-3">
                  <span class="counter" :data-target="stat.value.replace('+', '')">{{ stat.value }}</span>
                </div>
                <p class="text-gray-700 font-medium">{{ stat.label }}</p>
                <div class="w-16 h-1 bg-gradient-to-r from-emerald-500 to-green-500 mt-4 rounded-full mx-auto transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Enhanced Scroll indicator -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-in-up animation-delay-1600">
          <div class="animate-bounce w-6 h-10 border-2 border-emerald-600/30 rounded-full flex justify-center relative">
            <div class="w-1 h-2 bg-emerald-600 rounded-full mt-2 animate-pulse"></div>
            <div class="absolute inset-0 border-2 border-emerald-400/20 rounded-full animate-ping"></div>
          </div>
          <p class="text-sm text-gray-600 mt-2 text-center animate-pulse">Scroll untuk jelajahi</p>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="py-20 bg-white/50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 opacity-0 animate-fade-in-up">
              Mengapa Memilih <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 relative">
                SIDESA?
                <span class="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-green-500 transform scale-x-0 animate-scale-x"></span>
              </span>
            </h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto opacity-0 animate-fade-in-up animation-delay-200">
              Platform pelayanan surat desa terintegrasi dengan fitur-fitur unggulan
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div v-for="(feature, index) in features" 
                 :key="index"
                 class="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                 :style="{ animationDelay: `${400 + index * 200}ms` }"
                 @mouseenter="featureHover = index"
                 @mouseleave="featureHover = null">
              <div class="relative mb-8">
                <div class="w-20 h-20 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path v-if="index === 0" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    <path v-else-if="index === 1" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </div>
                <div class="absolute -inset-2 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <!-- Animated ring -->
                <div class="absolute -inset-4 border-2 border-emerald-400/20 rounded-2xl transform scale-0 group-hover:scale-100 transition-all duration-500"></div>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">{{ feature.title }}</h3>
              <p class="text-gray-600 leading-relaxed">
                {{ feature.description }}
              </p>
              <div class="mt-6 pt-6 border-t border-gray-200/50">
                <div class="flex items-center text-emerald-600 font-medium group-hover:translate-x-2 transition-transform duration-300">
                  <span>Pelajari lebih lanjut</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Services Section -->
      <section id="services" class="py-20 bg-gradient-to-br from-emerald-50/80 via-blue-50/80 to-cyan-50/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 opacity-0 animate-fade-in-up">
              Jenis <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 relative">
                Layanan
                <span class="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-blue-500 transform scale-x-0 animate-scale-x animation-delay-1000"></span>
              </span>
            </h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto opacity-0 animate-fade-in-up animation-delay-200">
              Berbagai jenis surat administrasi yang dapat diajukan secara online
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div v-for="(service, index) in services" 
                 :key="index"
                 class="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer opacity-0 animate-fade-in-up"
                 :style="{ animationDelay: `${400 + index * 100}ms` }"
                 @click="animateServiceCard(index)">
              <div class="relative mb-6">
                <div class="w-16 h-16 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path v-if="index === 0" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    <path v-else-if="index === 1" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0h-15" />
                    <path v-else-if="index === 2" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <div class="absolute -inset-2 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">{{ service.title }}</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                {{ service.description }}
              </p>
              <div class="text-emerald-600 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center">
                <span>Ajukan sekarang</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 opacity-0 animate-fade-in-up">
              Kata <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 relative">
                Pengguna
                <span class="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500 transform scale-x-0 animate-scale-x animation-delay-1500"></span>
              </span>
            </h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto opacity-0 animate-fade-in-up animation-delay-200">
              Pengalaman nyata warga menggunakan SIDESA
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div v-for="(testimonial, index) in testimonials" 
                 :key="index"
                 class="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                 :style="{ animationDelay: `${400 + index * 200}ms` }">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg relative overflow-hidden">
                  <span>{{ testimonial.initials }}</span>
                  <div class="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </div>
                <div class="ml-4">
                  <h4 class="font-bold text-gray-900">{{ testimonial.name }}</h4>
                  <p class="text-sm text-gray-600">{{ testimonial.role }}</p>
                </div>
              </div>
              <p class="text-gray-600 italic mb-6">"{{ testimonial.comment }}"</p>
              <div class="flex text-amber-400">
                <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transform hover:scale-125 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <!-- Animated quote mark -->
              <div class="absolute top-4 right-4 text-6xl text-emerald-100 opacity-50 -z-10">"</div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="relative py-24 overflow-hidden">
        <!-- Enhanced Animated background -->
        <div class="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600">
          <div class="absolute inset-0 opacity-20">
            <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full animate-spin-slow"></div>
            <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/30 rounded-full animate-ping-slow"></div>
            <div class="absolute top-3/4 left-3/4 w-48 h-48 bg-white/20 rounded-full animate-spin-slow animation-delay-3000"></div>
          </div>
          
          <!-- Animated particles -->
          <div class="absolute inset-0">
            <div v-for="i in 15" :key="i" 
                 class="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
                 :style="{
                   left: `${Math.random() * 100}%`,
                   top: `${Math.random() * 100}%`,
                   animationDelay: `${Math.random() * 3}s`
                 }">
            </div>
          </div>
        </div>

        <div class="relative max-w-4xl mx-auto px-4 text-center">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-8 opacity-0 animate-fade-in-up">
            Mulai Ajukan Surat Anda <span class="text-emerald-200 animate-pulse-slow">Sekarang</span>
          </h2>
          <p class="text-xl text-emerald-100 mb-12 max-w-2xl mx-auto opacity-0 animate-fade-in-up animation-delay-200">
            Bergabung dengan ratusan warga yang sudah merasakan kemudahan pelayanan digital
          </p>
          
          <div class="flex flex-col sm:flex-row justify-center gap-6">
            <router-link 
              to="/register" 
              class="relative px-10 py-5 bg-white text-emerald-700 rounded-2xl overflow-hidden group shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 opacity-0 animate-fade-in-up animation-delay-400"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-gray-100 to-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <div class="relative z-10 text-lg font-bold flex items-center justify-center">
                Buat Akun Gratis
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              <!-- Glowing effect -->
              <div class="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-green-400 rounded-2xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>
            </router-link>
            
            <router-link 
              to="/login" 
              class="relative px-10 py-5 bg-transparent text-white border-2 border-white/50 rounded-2xl overflow-hidden group hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-1 opacity-0 animate-fade-in-up animation-delay-600"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-white/0 to-white/5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <div class="relative z-10 text-lg font-bold">
                Sudah Punya Akun? Masuk
              </div>
              <!-- Shimmer effect -->
              <div class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" style="background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)"></div>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="bg-gray-900 text-white pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div class="flex items-center space-x-3 mb-6 group cursor-pointer" @click="$router.push('/')">
              <div class="relative">
                <div class="w-12 h-12 bg-gradient-to-tr from-emerald-500 to-green-600 p-2 rounded-full shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <div class="absolute -inset-1 bg-emerald-500/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div>
                <h3 class="text-2xl font-bold">SIDESA</h3>
                <p class="text-sm text-gray-400">Sistem Digital Pelayanan Desa</p>
              </div>
            </div>
            <p class="text-gray-400 text-sm leading-relaxed">
              Platform pelayanan surat desa digital yang memudahkan warga dalam mengurus administrasi secara online.
            </p>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6 pb-2 border-b border-gray-800">Menu</h4>
            <ul class="space-y-3">
              <li v-for="(item, index) in navItems" :key="index">
                <a :href="item.href" class="text-gray-400 hover:text-white transition-all duration-200 group">
                  <span class="group-hover:ml-2 transition-all duration-200">{{ item.text }}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6 pb-2 border-b border-gray-800">Akun</h4>
            <ul class="space-y-3">
              <li><router-link to="/login" class="text-gray-400 hover:text-white transition-all duration-200 group"><span class="group-hover:ml-2 transition-all duration-200">Masuk</span></router-link></li>
              <li><router-link to="/register" class="text-gray-400 hover:text-white transition-all duration-200 group"><span class="group-hover:ml-2 transition-all duration-200">Daftar</span></router-link></li>
              <li><router-link to="/forgot-password" class="text-gray-400 hover:text-white transition-all duration-200 group"><span class="group-hover:ml-2 transition-all duration-200">Lupa Password</span></router-link></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6 pb-2 border-b border-gray-800">Kontak</h4>
            <ul class="space-y-4">
              <li class="flex items-start text-gray-400 group hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>Balai Desa, Kec. Sejahtera, Kab. Makmur</span>
              </li>
              <li class="flex items-start text-gray-400 group hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>(021) 1234-5678</span>
              </li>
              <li class="flex items-start text-gray-400 group hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@sidesa.desa.id</span>
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-gray-800">
              <h5 class="font-medium mb-4">Follow Kami</h5>
              <div class="flex space-x-4">
                <a href="#" 
                   class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:scale-110 transition-all duration-300">
                  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" 
                   class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:scale-110 transition-all duration-300">
                  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" 
                   class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:scale-110 transition-all duration-300">
                  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-12 pt-8 border-t border-gray-800 text-center">
          <p class="text-gray-400 text-sm">
            © {{ new Date().getFullYear() }} SIDESA - Sistem Digital Pelayanan Desa. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// State
const showMobileMenu = ref(false)
const hoveredNav = ref(null)
const isScrolled = ref(false)
const navbarHeight = ref(0)
const featureHover = ref(null)
const particleClasses = [
  'w-1 h-1 bg-emerald-400/30',
  'w-2 h-2 bg-blue-400/40',
  'w-1.5 h-1.5 bg-cyan-400/30',
  'w-0.5 h-0.5 bg-green-400/20',
  'w-1 h-1 bg-teal-400/30'
]

// Data with submenus
const navItems = [
  { 
    text: 'Beranda', 
    href: '#home' 
  },
  { 
    text: 'Fitur', 
    href: '#features' 
  },
  { 
    text: 'Layanan', 
    href: '#services',
    submenu: [
      { text: 'Surat Domisili', href: '#service-domisili' },
      { text: 'Surat Tidak Mampu', href: '#service-miskin' },
      { text: 'Surat Usaha', href: '#service-usaha' },
      { text: 'Surat Nikah', href: '#service-nikah' }
    ]
  },
  { 
    text: 'Tentang', 
    href: '#about',
    submenu: [
      { text: 'Visi & Misi', href: '#visi-misi' },
      { text: 'Tim Kami', href: '#team' },
      { text: 'Sejarah', href: '#history' }
    ]
  },
  { 
    text: 'Kontak', 
    href: '#contact' 
  }
]

const stats = [
  { value: '500+', label: 'Warga Terdaftar' },
  { value: '2,000+', label: 'Surat Terproses' },
  { value: '24/7', label: 'Pelayanan Online' }
]

const features = [
  {
    title: 'Ajukan Online',
    description: 'Ajukan surat kapan saja, 24/7 tanpa perlu datang ke kantor desa. Isi formulir digital dengan mudah.'
  },
  {
    title: 'Pantau Real-time',
    description: 'Pantau status pengajuan surat Anda secara real-time. Dapatkan notifikasi setiap ada perkembangan.'
  },
  {
    title: 'Download Digital',
    description: 'Unduh surat yang sudah selesai dalam format digital. Simpan dan cetak kapan saja dibutuhkan.'
  }
]

const services = [
  {
    title: 'Surat Domisili',
    description: 'Untuk keperluan administrasi KTP, KK, dan lainnya'
  },
  {
    title: 'Surat Tidak Mampu',
    description: 'Untuk pengajuan bantuan sosial dan beasiswa'
  },
  {
    title: 'Surat Usaha',
    description: 'Untuk legalitas dan perizinan usaha mikro'
  },
  {
    title: 'Surat Nikah',
    description: 'Untuk persiapan administrasi pernikahan'
  }
]

const testimonials = [
  {
    initials: 'AR',
    name: 'Ahmad Rizki',
    role: 'Warga Desa Sejahtera',
    comment: 'Proses pengajuan surat domisili jadi sangat cepat, tidak perlu antri lama di kantor desa lagi.',
    rating: 5
  },
  {
    initials: 'SM',
    name: 'Siti Maimunah',
    role: 'Ibu Rumah Tangga',
    comment: 'Sangat membantu untuk urusan administrasi anak sekolah, tinggal upload berkas dari rumah.',
    rating: 5
  },
  {
    initials: 'BW',
    name: 'Bambang Widodo',
    role: 'Pengusaha Mikro',
    comment: 'Surat usaha bisa diproses dalam 2 hari kerja, pelayanan yang sangat efisien.',
    rating: 5
  }
]

// Methods
const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const animateServiceCard = (index) => {
  // Add click animation
  const card = document.querySelectorAll('#services .group')[index]
  card.classList.add('animate-pulse-once')
  setTimeout(() => {
    card.classList.remove('animate-pulse-once')
  }, 300)
}

// Handle scroll
const handleScroll = () => {
  isScrolled.value = window.scrollY > 10
}

// Initialize counter animation
const initCounterAnimation = () => {
  const counters = document.querySelectorAll('.counter')
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target')
    if (isNaN(target)) {
      counter.textContent = counter.getAttribute('data-target')
      return
    }
    
    const increment = target / 100
    let current = 0
    
    const updateCounter = () => {
      if (current < target) {
        current += increment
        counter.textContent = Math.ceil(current) + '+'
        setTimeout(updateCounter, 20)
      } else {
        counter.textContent = target + '+'
      }
    }
    
    // Start when element is in viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateCounter()
          observer.unobserve(entry.target)
        }
      })
    })
    
    observer.observe(counter)
  })
}

// Animation on scroll
onMounted(() => {
  // Set navbar height
  navbarHeight.value = document.querySelector('nav').offsetHeight
  
  // Handle scroll
  window.addEventListener('scroll', handleScroll)
  handleScroll()
  
  // Initialize counter animation
  setTimeout(() => {
    initCounterAnimation()
  }, 1000)
  
  // Add scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in-up-visible')
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
      }
    })
  }, observerOptions)

  document.querySelectorAll('.animate-fade-in-up').forEach(el => {
    observer.observe(el)
  })
  
  // Add hover effect to service cards
  document.querySelectorAll('#services .group').forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px)'
    })
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)'
    })
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Enhanced Custom Animations */
@keyframes gradient-shift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) translateX(0) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) translateX(10px) rotate(5deg);
  }
  66% {
    transform: translateY(10px) translateX(-10px) rotate(-5deg);
  }
}

@keyframes float-slow {
  0%, 100% {
    transform: translateY(0) translateX(0);
  }
  50% {
    transform: translateY(-100px) translateX(50px);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-30px);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes typing {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes ping-ring {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  70%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

@keyframes scale-x {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes dropdown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse-once {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Animation Classes */
.animate-gradient {
  animation: gradient-shift 3s ease infinite;
  background-size: 300% 300%;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-slow {
  animation: float-slow 20s ease-in-out infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 2s ease-in-out infinite;
}

.animate-bounce-slow {
  animation: bounce-slow 6s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

.animate-ping-slow {
  animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}

.animate-typing {
  animation: typing 2s steps(20, end) forwards;
  border-right: 4px solid #10b981;
  white-space: nowrap;
  overflow: hidden;
}

.animate-sparkle {
  animation: sparkle 2s ease-in-out infinite;
}

.animate-ping-ring {
  animation: ping-ring 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.animate-scale-x {
  animation: scale-x 0.6s ease-out forwards;
  transform-origin: left;
}

.animate-dropdown {
  animation: dropdown 0.3s ease-out forwards;
}

.animate-pulse-once {
  animation: pulse-once 0.3s ease-in-out;
}

/* Animation Delays */
.animation-delay-200 {
  animation-delay: 200ms;
}

.animation-delay-300 {
  animation-delay: 300ms;
}

.animation-delay-400 {
  animation-delay: 400ms;
}

.animation-delay-600 {
  animation-delay: 600ms;
}

.animation-delay-800 {
  animation-delay: 800ms;
}

.animation-delay-1000 {
  animation-delay: 1000ms;
}

.animation-delay-1200 {
  animation-delay: 1200ms;
}

.animation-delay-1400 {
  animation-delay: 1400ms;
}

.animation-delay-1500 {
  animation-delay: 1500ms;
}

.animation-delay-1600 {
  animation-delay: 1600ms;
}

.animation-delay-2000 {
  animation-delay: 2000ms;
}

.animation-delay-3000 {
  animation-delay: 3000ms;
}

.animation-delay-4000 {
  animation-delay: 4000ms;
}

/* Enhanced Custom scrollbar */
::-webkit-scrollbar {
  width: 12px;
}

::-webkit-scrollbar-track {
  background: linear-gradient(to bottom, #f0fdf4, #ecfeff);
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #10b981, #0d9488);
  border-radius: 6px;
  border: 2px solid #f0fdf4;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #059669, #0f766e);
}

/* Enhanced hover effects */
.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Smooth scrolling for anchor links */
html {
  scroll-behavior: smooth;
}

/* Ensure content doesn't jump behind fixed navbar */
section[id] {
  scroll-margin-top: 80px;
}

/* Improved mobile menu animations */
.mobile-menu-enter-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 1, 1);
}

/* Enhanced focus styles */
:focus {
  outline: 2px solid #10b981;
  outline-offset: 2px;
}

/* Loading animation for lazy elements */
@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.shimmer {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
}
</style>