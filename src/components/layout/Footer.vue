<template>
  <!-- Footer Sederhana -->
  <footer class="bg-gradient-to-r from-gray-50 to-white border-t border-gray-200 py-6 px-4 md:px-8">
    <div class="max-w-7xl mx-auto">
      <!-- Main Footer Content -->
      <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <!-- Brand Info -->
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-green-600 p-1.5 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-800">SIDESA</h3>
            <p class="text-sm text-gray-600">Sistem Digital Pelayanan Desa</p>
          </div>
        </div>

        <!-- Copyright -->
        <div class="text-center md:text-right">
          <p class="text-sm text-gray-600">
            © {{ new Date().getFullYear() }} SIDESA - Hak Cipta Dilindungi Undang-Undang
          </p>
          <p class="text-xs text-gray-500 mt-1">
            <a href="mailto:info@sidesa.desa.id" class="hover:text-emerald-600 transition duration-150">
              info@sidesa.desa.id
            </a>
            • 
            <a href="tel:+622112345678" class="hover:text-emerald-600 transition duration-150">
              (021) 1234-5678
            </a>
          </p>
        </div>
      </div>

      <!-- Simple Navigation (Optional) -->
      <div class="mt-6 pt-4 border-t border-gray-200 text-center">
        <div class="flex flex-wrap justify-center gap-4 md:gap-6">
          <router-link to="/dashboard" class="text-sm text-gray-600 hover:text-emerald-600 transition duration-150">
            Dashboard
          </router-link>
          <router-link to="/pengajuan" class="text-sm text-gray-600 hover:text-emerald-600 transition duration-150">
            Pengajuan
          </router-link>
          <router-link to="/riwayat" class="text-sm text-gray-600 hover:text-emerald-600 transition duration-150">
            Riwayat
          </router-link>
          <router-link to="/profil" class="text-sm text-gray-600 hover:text-emerald-600 transition duration-150">
            Profil
          </router-link>
          <router-link to="/bantuan" class="text-sm text-gray-600 hover:text-emerald-600 transition duration-150">
            Bantuan
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Tidak perlu logic kompleks untuk footer sederhana
</script>

<style scoped>
/* Tidak memerlukan style khusus */
</style>