<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Laporan Pengajuan Surat</h1>
            <p class="text-gray-600 mt-2">Analisis dan statistik pengajuan surat desa</p>
          </div>
          <div class="flex items-center space-x-3 mt-4 md:mt-0">
            <!-- Tombol Download PDF -->
            <button 
              @click="downloadPDF"
              :disabled="laporanData.length === 0 || isGeneratingPDF"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 flex items-center shadow-sm disabled:opacity-50"
            >
              <svg v-if="isGeneratingPDF" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {{ isGeneratingPDF ? 'Membuat PDF...' : 'Download PDF' }}
            </button>

            <button 
              @click="exportToExcel"
              :disabled="isExporting"
              class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-200 flex items-center shadow-sm disabled:opacity-50"
            >
              <svg v-if="isExporting" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {{ isExporting ? 'Mengekspor...' : 'Export Excel' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Statistik Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-blue-100 text-sm font-medium">Total Pengajuan</p>
              <p class="text-2xl font-bold mt-1">{{ totalPengajuan }}</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <div class="mt-4 text-sm text-blue-100">Semua waktu</div>
        </div>

        <div class="bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-emerald-100 text-sm font-medium">Disetujui</p>
              <p class="text-2xl font-bold mt-1">{{ statistik.disetujui }}</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="mt-4 text-sm text-emerald-100">{{ statistik.persenDisetujui }}% dari total</div>
        </div>

        <div class="bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-amber-100 text-sm font-medium">Dalam Proses</p>
              <p class="text-2xl font-bold mt-1">{{ statistik.dalamProses }}</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="mt-4 text-sm text-amber-100">{{ statistik.persenDalamProses }}% dari total</div>
        </div>

        <div class="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-red-100 text-sm font-medium">Ditolak</p>
              <p class="text-2xl font-bold mt-1">{{ statistik.ditolak }}</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
          <div class="mt-4 text-sm text-red-100">{{ statistik.persenDitolak }}% dari total</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Form Filter Laporan -->
        <div>
          <div class="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-green-50">
              <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter Laporan
              </h2>
              <p class="text-sm text-gray-600 mt-1">Pilih periode laporan</p>
            </div>
            
            <div class="p-6">
              <div class="space-y-6">
                <!-- Tab Pilihan -->
                <div class="border-b border-gray-200">
                  <nav class="-mb-px flex space-x-4">
                    <button
                      v-for="tab in tabs"
                      :key="tab.id"
                      @click="activeTab = tab.id"
                      :class="[
                        'py-2 px-1 text-sm font-medium border-b-2 transition duration-150',
                        activeTab === tab.id
                          ? 'border-emerald-500 text-emerald-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      ]"
                    >
                      {{ tab.name }}
                    </button>
                  </nav>
                </div>

                <!-- Form Laporan Harian -->
                <div v-if="activeTab === 'harian'" class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Pilih Tanggal
                      <span class="text-red-500">*</span>
                    </label>
                    <input 
                      type="date" 
                      v-model="filterHarian.tanggal"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    />
                  </div>
                  
                  <button 
                    @click="generateLaporanHarian"
                    :disabled="!filterHarian.tanggal || isLoading"
                    :class="[
                      'w-full px-4 py-3 rounded-lg font-medium transition duration-200 flex items-center justify-center',
                      (!filterHarian.tanggal || isLoading) 
                        ? 'bg-gray-400 cursor-not-allowed text-white' 
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    ]"
                  >
                    <svg v-if="isLoading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Generate Laporan
                  </button>
                </div>

                <!-- Form Laporan Mingguan -->
                <div v-if="activeTab === 'mingguan'" class="space-y-4">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tanggal Mulai
                        <span class="text-red-500">*</span>
                      </label>
                      <input 
                        type="date" 
                        v-model="filterMingguan.mulai"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tanggal Sampai
                        <span class="text-red-500">*</span>
                      </label>
                      <input 
                        type="date" 
                        v-model="filterMingguan.sampai"
                        :min="filterMingguan.mulai"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                      />
                    </div>
                  </div>
                  
                  <div v-if="filterMingguan.mulai && filterMingguan.sampai" class="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p class="text-sm text-blue-700">
                      Periode: {{ formatTanggal(filterMingguan.mulai) }} - {{ formatTanggal(filterMingguan.sampai) }}
                      <span class="block text-xs text-blue-600 mt-1">
                        ({{ hitungSelisihHari }} hari)
                      </span>
                    </p>
                  </div>
                  
                  <button 
                    @click="generateLaporanMingguan"
                    :disabled="!filterMingguan.mulai || !filterMingguan.sampai || isLoading"
                    :class="[
                      'w-full px-4 py-3 rounded-lg font-medium transition duration-200 flex items-center justify-center',
                      (!filterMingguan.mulai || !filterMingguan.sampai || isLoading) 
                        ? 'bg-gray-400 cursor-not-allowed text-white' 
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    ]"
                  >
                    <svg v-if="isLoading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generate Laporan Mingguan
                  </button>
                </div>

                <!-- Form Laporan Bulanan -->
                <div v-if="activeTab === 'bulanan'" class="space-y-4">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Bulan
                        <span class="text-red-500">*</span>
                      </label>
                      <select 
                        v-model="filterBulanan.bulan"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                      >
                        <option value="" disabled>Pilih Bulan</option>
                        <option v-for="month in months" :key="month.value" :value="month.value">
                          {{ month.label }}
                        </option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tahun
                        <span class="text-red-500">*</span>
                      </label>
                      <select 
                        v-model="filterBulanan.tahun"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required
                      >
                        <option value="" disabled>Pilih Tahun</option>
                        <option v-for="year in years" :key="year" :value="year">
                          {{ year }}
                        </option>
                      </select>
                    </div>
                  </div>
                  
                  <div v-if="filterBulanan.bulan && filterBulanan.tahun" class="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <p class="text-sm text-emerald-700">
                      Laporan Bulan: {{ getMonthName(filterBulanan.bulan) }} {{ filterBulanan.tahun }}
                    </p>
                  </div>
                  
                  <button 
                    @click="generateLaporanBulanan"
                    :disabled="!filterBulanan.bulan || !filterBulanan.tahun || isLoading"
                    :class="[
                      'w-full px-4 py-3 rounded-lg font-medium transition duration-200 flex items-center justify-center',
                      (!filterBulanan.bulan || !filterBulanan.tahun || isLoading) 
                        ? 'bg-gray-400 cursor-not-allowed text-white' 
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    ]"
                  >
                    <svg v-if="isLoading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generate Laporan Bulanan
                  </button>
                </div>

                <!-- Form Laporan Tahunan -->
                <div v-if="activeTab === 'tahunan'" class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Tahun
                      <span class="text-red-500">*</span>
                    </label>
                    <select 
                      v-model="filterTahunan.tahun"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    >
                      <option value="" disabled>Pilih Tahun</option>
                      <option v-for="year in years" :key="year" :value="year">
                        {{ year }}
                      </option>
                    </select>
                  </div>
                  
                  <div v-if="filterTahunan.tahun" class="bg-purple-50 border border-purple-200 rounded-lg p-3">
                    <p class="text-sm text-purple-700">
                      Laporan Tahun: {{ filterTahunan.tahun }}
                    </p>
                  </div>
                  
                  <button 
                    @click="generateLaporanTahunan"
                    :disabled="!filterTahunan.tahun || isLoading"
                    :class="[
                      'w-full px-4 py-3 rounded-lg font-medium transition duration-200 flex items-center justify-center',
                      (!filterTahunan.tahun || isLoading) 
                        ? 'bg-gray-400 cursor-not-allowed text-white' 
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    ]"
                  >
                    <svg v-if="isLoading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generate Laporan Tahunan
                  </button>
                </div>
              </div>

              <!-- Info -->
              <div class="mt-8 pt-6 border-t border-gray-200">
                <div class="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p class="text-sm text-gray-600">
                      Laporan akan menampilkan data pengajuan surat berdasarkan periode yang dipilih.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Hasil Laporan -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-cyan-50">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between">
                <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Hasil Laporan
                </h2>
                <div class="flex items-center space-x-3 mt-2 sm:mt-0">
                  <button 
                    v-if="laporanData.length > 0"
                    @click="printLaporan"
                    class="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition duration-200 flex items-center text-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print
                  </button>
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                    {{ laporanData.length }} Data
                  </span>
                </div>
              </div>
              <p class="text-sm text-gray-600 mt-1" v-if="periodeLaporan">
                Periode: {{ periodeLaporan }}
              </p>
            </div>
            
            <div class="p-6">
              <!-- Empty State -->
              <div v-if="laporanData.length === 0" class="text-center py-12">
                <div class="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 class="text-lg font-semibold text-gray-700 mb-2">Belum ada laporan</h4>
                <p class="text-gray-500 max-w-md mx-auto">
                  Pilih filter periode dan generate laporan untuk melihat data pengajuan surat.
                </p>
              </div>

              <!-- Tabel Hasil -->
              <div v-else>
                <div class="overflow-x-auto" id="laporanTable">
                  <table class="w-full">
                    <thead class="bg-gray-50">
                      <tr class="text-left text-gray-600 text-sm">
                        <th class="py-3 px-4 font-semibold border-b">No</th>
                        <th class="py-3 px-4 font-semibold border-b">Nama Warga</th>
                        <th class="py-3 px-4 font-semibold border-b">Jenis Surat</th>
                        <th class="py-3 px-4 font-semibold border-b">Tanggal</th>
                        <th class="py-3 px-4 font-semibold border-b">Status</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                      <tr 
                        v-for="(item, index) in paginatedData" 
                        :key="item.id" 
                        class="hover:bg-gray-50 transition duration-150"
                      >
                        <td class="py-3 px-4 text-gray-700">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
                        <td class="py-3 px-4">
                          <div class="flex items-center">
                            <div class="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-sm mr-3">
                              {{ item.user.nama.charAt(0) }}
                            </div>
                            <div>
                              <p class="font-medium text-gray-800">{{ item.user.nama }}</p>
                              <p class="text-xs text-gray-500">NIK: {{ item.user.nik }}</p>
                            </div>
                          </div>
                        </td>
                        <td class="py-3 px-4">
                          <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            {{ item.jenis_surat }}
                          </span>
                        </td>
                        <td class="py-3 px-4">
                          <p class="text-gray-700">{{ formatTanggal(item.createdAt) }}</p>
                          <p class="text-xs text-gray-500">{{ formatWaktu(item.createdAt) }}</p>
                        </td>
                        <td class="py-3 px-4">
                          <span 
                            class="px-3 py-1 rounded-full text-xs font-medium"
                            :class="{
                              'bg-emerald-100 text-emerald-800': item.status === 'selesai',
                              'bg-amber-100 text-amber-800': item.status === 'pending',
                              'bg-red-100 text-red-800': item.status === 'ditolak',
                            }"
                          >
                            {{ item.status }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <!-- Pagination -->
                <div v-if="laporanData.length > itemsPerPage" class="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div class="text-sm text-gray-600">
                    Menampilkan {{ Math.min((currentPage - 1) * itemsPerPage + 1, laporanData.length) }} 
                    - {{ Math.min(currentPage * itemsPerPage, laporanData.length) }} 
                    dari {{ laporanData.length }} data
                  </div>
                  
                  <div class="flex items-center space-x-1">
                    <!-- Tombol Previous -->
                    <button 
                      @click="prevPage"
                      :disabled="currentPage === 1"
                      :class="[
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition duration-200',
                        currentPage === 1 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                      ]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    
                    <!-- Nomor Halaman -->
                    <button 
                      v-for="page in pageNumbers"
                      :key="page"
                      @click="goToPage(page)"
                      :class="[
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition duration-200 min-w-[40px]',
                        page === '...' 
                          ? 'bg-white text-gray-500 cursor-default' 
                          : page === currentPage
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                      ]"
                      :disabled="page === '...'"
                    >
                      {{ page }}
                    </button>
                    
                    <!-- Tombol Next -->
                    <button 
                      @click="nextPage"
                      :disabled="currentPage === totalPages"
                      :class="[
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition duration-200',
                        currentPage === totalPages 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                      ]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  
                  <!-- Jumlah Data per Halaman -->
                  <div class="flex items-center space-x-2">
                    <span class="text-sm text-gray-600">Data per halaman:</span>
                    <select 
                      v-model="itemsPerPage"
                      @change="currentPage = 1"
                      class="px-2 py-1 border border-gray-300 rounded text-sm"
                    >
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                </div>

                <!-- Ringkasan -->
                <div class="mt-8 pt-6 border-t border-gray-200">
                  <h4 class="font-semibold text-gray-800 mb-4">Ringkasan Laporan</h4>
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-gray-50 p-4 rounded-lg">
                      <p class="text-sm text-gray-600">Total Data</p>
                      <p class="text-2xl font-bold text-gray-800">{{ laporanData.length }}</p>
                    </div>
                    <div class="bg-emerald-50 p-4 rounded-lg">
                      <p class="text-sm text-emerald-600">Disetujui</p>
                      <p class="text-2xl font-bold text-emerald-700">
                        {{ hitungStatus('selesai') }}
                      </p>
                    </div>
                    <div class="bg-amber-50 p-4 rounded-lg">
                      <p class="text-sm text-amber-600">Dalam Proses</p>
                      <p class="text-2xl font-bold text-amber-700">
                        {{ hitungStatus('pending') }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Grafik -->
      <div v-if="laporanData.length > 0" class="mt-8">
        <div class="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 class="text-xl font-bold text-gray-800 mb-6">Visualisasi Data</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Pie Chart Status -->
            <div>
              <h4 class="font-semibold text-gray-700 mb-4">Distribusi Status</h4>
              <div class="h-64 flex items-center justify-center">
                <!-- Simple Pie Chart -->
                <div class="relative w-48 h-48">
                  <div 
                    v-for="(slice, index) in pieChartData" 
                    :key="index"
                    class="absolute inset-0 rounded-full"
                    :style="{
                      clipPath: `polygon(50% 50%, 50% 0%, ${slice.endX}% ${slice.endY}%, ${slice.startX}% ${slice.startY}%)`,
                      backgroundColor: slice.color
                    }"
                  ></div>
                  <div class="absolute inset-0 flex items-center justify-center">
                    <div class="text-center">
                      <p class="text-2xl font-bold text-gray-800">{{ laporanData.length }}</p>
                      <p class="text-sm text-gray-600">Total</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-4 flex justify-center space-x-4">
                <div v-for="slice in pieChartData" :key="slice.label" class="flex items-center">
                  <div class="w-3 h-3 rounded-full mr-2" :style="{ backgroundColor: slice.color }"></div>
                  <span class="text-sm text-gray-600">{{ slice.label }}: {{ slice.value }}</span>
                </div>
              </div>
            </div>

            <!-- Bar Chart Harian -->
            <div>
              <h4 class="font-semibold text-gray-700 mb-4">Trend Harian</h4>
              <div class="h-64">
                <div class="flex items-end h-48 space-x-2 justify-between">
                  <div v-for="day in dailyTrend" :key="day.date" class="flex flex-col items-center flex-1">
                    <div class="text-xs text-gray-500 mb-2">{{ day.label }}</div>
                    <div class="relative w-6">
                      <div 
                        class="w-6 mx-auto bg-gradient-to-t from-emerald-500 to-green-400 rounded-t-lg"
                        :style="{ height: day.count * 10 + 'px' }"
                      ></div>
                      <div class="text-xs text-center mt-1 font-medium">{{ day.count }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Toast Notifications -->
      <transition name="fade">
        <div v-if="showSuccessToast" class="fixed top-4 right-4 z-50">
          <div class="bg-green-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg flex items-center max-w-xs sm:max-w-md">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs sm:text-sm">{{ successMessage }}</span>
          </div>
        </div>
      </transition>

      <transition name="fade">
        <div v-if="showErrorToast" class="fixed top-4 right-4 z-50">
          <div class="bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg flex items-center max-w-xs sm:max-w-md">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs sm:text-sm">{{ errorMessage }}</span>
          </div>
        </div>
      </transition>
    </main>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '../../components/DefaultLayout.vue'
import { ref, computed, onMounted } from 'vue'
import api from '../../axios'
import html2pdf from 'html2pdf.js'

// State
const activeTab = ref('harian')
const isLoading = ref(false)
const isExporting = ref(false)
const isGeneratingPDF = ref(false)
const laporanData = ref([])
const periodeLaporan = ref('')

// State untuk pagination dan notifikasi
const currentPage = ref(1)
const itemsPerPage = ref(10)
const showSuccessToast = ref(false)
const showErrorToast = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Filter Data
const filterHarian = ref({ tanggal: '' })
const filterMingguan = ref({ mulai: '', sampai: '' })
const filterBulanan = ref({ bulan: '', tahun: '' })
const filterTahunan = ref({ tahun: '' })

// Statistik Dashboard
const statistikDashboard = ref({
  surat_masuk: 0,
  suratAcc: 0,
  tolakSurat: 0,
  jmlh_user: 0
})

// Tabs
const tabs = ref([
  { id: 'harian', name: 'Harian' },
  { id: 'mingguan', name: 'Mingguan' },
  { id: 'bulanan', name: 'Bulanan' },
  { id: 'tahunan', name: 'Tahunan' }
])

// Data statis untuk dropdown
const months = ref([
  { value: 1, label: 'Januari' },
  { value: 2, label: 'Februari' },
  { value: 3, label: 'Maret' },
  { value: 4, label: 'April' },
  { value: 5, label: 'Mei' },
  { value: 6, label: 'Juni' },
  { value: 7, label: 'Juli' },
  { value: 8, label: 'Agustus' },
  { value: 9, label: 'September' },
  { value: 10, label: 'Oktober' },
  { value: 11, label: 'November' },
  { value: 12, label: 'Desember' }
])

// Generate tahun dari 2023 sampai sekarang
const years = computed(() => {
  const currentYear = new Date().getFullYear()
  const yearsArray = []
  for (let year = 2023; year <= currentYear; year++) {
    yearsArray.push(year)
  }
  return yearsArray.reverse()
})

// Computed untuk pagination
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return laporanData.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(laporanData.value.length / itemsPerPage.value)
})

const pageNumbers = computed(() => {
  const pages = []
  const total = totalPages.value
  const current = currentPage.value
  const delta = 2
  
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...')
    }
  }
  
  return pages
})

// Computed untuk tampilan
const totalPengajuan = computed(() => {
  return statistikDashboard.value.surat_masuk + 
         statistikDashboard.value.suratAcc + 
         statistikDashboard.value.tolakSurat
})

const statistik = computed(() => {
  const total = totalPengajuan.value
  const disetujui = statistikDashboard.value.suratAcc
  const dalamProses = statistikDashboard.value.surat_masuk
  const ditolak = statistikDashboard.value.tolakSurat
  
  return {
    disetujui,
    dalamProses,
    ditolak,
    persenDisetujui: total > 0 ? Math.round((disetujui / total) * 100) : 0,
    persenDalamProses: total > 0 ? Math.round((dalamProses / total) * 100) : 0,
    persenDitolak: total > 0 ? Math.round((ditolak / total) * 100) : 0
  }
})

const hitungSelisihHari = computed(() => {
  if (!filterMingguan.value.mulai || !filterMingguan.value.sampai) return 0
  const start = new Date(filterMingguan.value.mulai)
  const end = new Date(filterMingguan.value.sampai)
  const diffTime = Math.abs(end - start)
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
})

const pieChartData = computed(() => {
  const statusCounts = {
    'Selesai': hitungStatus('Selesai'),
    'Dalam Proses': hitungStatus('Dalam Proses'),
    'Ditolak': hitungStatus('Ditolak'),
    'Menunggu': hitungStatus('Menunggu')
  }
  
  const total = laporanData.value.length || 1
  let startAngle = 0
  const colors = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6']
  
  return Object.entries(statusCounts)
    .filter(([_, value]) => value > 0)
    .map(([label, value], index) => {
      const percentage = (value / total) * 100
      const angle = (percentage / 100) * 360
      const endAngle = startAngle + angle
      
      // Calculate coordinates for clip-path
      const startX = 50 + 50 * Math.cos((startAngle - 90) * Math.PI / 180)
      const startY = 50 + 50 * Math.sin((startAngle - 90) * Math.PI / 180)
      const endX = 50 + 50 * Math.cos((endAngle - 90) * Math.PI / 180)
      const endY = 50 + 50 * Math.sin((endAngle - 90) * Math.PI / 180)
      
      const result = {
        label,
        value,
        percentage,
        color: colors[index % colors.length],
        startX,
        startY,
        endX,
        endY
      }
      
      startAngle = endAngle
      return result
    })
})

const dailyTrend = computed(() => {
  if (laporanData.value.length === 0) return []
  
  // Group by date
  const grouped = {}
  laporanData.value.forEach(item => {
    const date = new Date(item.createdAt).toLocaleDateString('id-ID', { weekday: 'short' })
    if (!grouped[date]) grouped[date] = 0
    grouped[date]++
  })
  
  return Object.entries(grouped).map(([date, count]) => ({
    label: date,
    date,
    count
  }))
})

// Methods
const formatTanggal = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

const formatWaktu = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getMonthName = (monthNumber) => {
  const month = months.value.find(m => m.value === parseInt(monthNumber))
  return month ? month.label : ''
}

const hitungStatus = (status) => {
  return laporanData.value.filter(item => item.status === status).length
}

const formatDataLaporan = (data) => {
  return data.map(item => ({
    id: item._id,
    user: {
      nama: item.user_id?.name || item.user?.nama || 'N/A',
      nik: item.user_id?.nik || item.user?.nik || 'N/A'
    },
    jenis_surat: item.jenis_surat || 'Tidak diketahui',
    createdAt: item.createdAt,
    status: item.status_surat || item.status || 'Menunggu',
    status_surat: item.status_surat
  }))
}

// Methods untuk pagination
const goToPage = (page) => {
  if (page !== '...' && page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

// Methods untuk notifikasi
const showToast = (type, message, duration = 3000) => {
  if (type === 'success') {
    successMessage.value = message
    showSuccessToast.value = true
  } else {
    errorMessage.value = message
    showErrorToast.value = true
  }
  
  setTimeout(() => {
    if (type === 'success') {
      showSuccessToast.value = false
    } else {
      showErrorToast.value = false
    }
  }, duration)
}

// API Functions
const generateLaporanHarian = async () => {
  if (!filterHarian.value.tanggal) {
    showToast('error', 'Silakan pilih tanggal terlebih dahulu')
    return
  }
  
  isLoading.value = true
  currentPage.value = 1 // Reset ke halaman pertama
  
  try {
    const response = await api.post('/laporanHarian', {
      tanggal: filterHarian.value.tanggal
    })
    
    laporanData.value = formatDataLaporan(response.data.data)
    
    periodeLaporan.value = `Harian: ${formatTanggal(filterHarian.value.tanggal)}`
    
    if (laporanData.value.length === 0) {
      showToast('error', 'Tidak ada data untuk periode yang dipilih')
    } else {
      showToast('success', `Laporan harian berhasil digenerate: ${laporanData.value.length} data ditemukan`)
    }
    
  } catch (error) {
    console.error('Error generate laporan harian:', error)
    showToast('error', error.response?.data?.message || 'Terjadi kesalahan saat generate laporan')
  } finally {
    isLoading.value = false
  }
}

const generateLaporanMingguan = async () => {
  if (!filterMingguan.value.mulai || !filterMingguan.value.sampai) {
    showToast('error', 'Silakan pilih tanggal mulai dan tanggal sampai')
    return
  }
  
  isLoading.value = true
  currentPage.value = 1 // Reset ke halaman pertama
  
  try {
    const response = await api.post('/laporanMingguan', {
      mulai: filterMingguan.value.mulai,
      sampai: filterMingguan.value.sampai
    })
    
    laporanData.value = formatDataLaporan(response.data.data)
    
    periodeLaporan.value = `Mingguan: ${formatTanggal(filterMingguan.value.mulai)} - ${formatTanggal(filterMingguan.value.sampai)}`
    
    if (laporanData.value.length === 0) {
      showToast('error', 'Tidak ada data untuk periode yang dipilih')
    } else {
      showToast('success', `Laporan mingguan berhasil digenerate: ${laporanData.value.length} data ditemukan`)
    }
    
  } catch (error) {
    console.error('Error generate laporan mingguan:', error)
    showToast('error', error.response?.data?.message || 'Terjadi kesalahan saat generate laporan')
  } finally {
    isLoading.value = false
  }
}

const generateLaporanBulanan = async () => {
  if (!filterBulanan.value.bulan || !filterBulanan.value.tahun) {
    showToast('error', 'Silakan pilih bulan dan tahun')
    return
  }
  
  isLoading.value = true
  currentPage.value = 1 // Reset ke halaman pertama
  
  try {
    const response = await api.post('/laporanBulanan', {
      bulan: filterBulanan.value.bulan,
      tahun: filterBulanan.value.tahun
    })
    
    laporanData.value = formatDataLaporan(response.data.data)
    
    periodeLaporan.value = `Bulanan: ${getMonthName(filterBulanan.value.bulan)} ${filterBulanan.value.tahun}`
    
    if (laporanData.value.length === 0) {
      showToast('error', 'Tidak ada data untuk periode yang dipilih')
    } else {
      showToast('success', `Laporan bulanan berhasil digenerate: ${laporanData.value.length} data ditemukan`)
    }
    
  } catch (error) {
    console.error('Error generate laporan bulanan:', error)
    showToast('error', error.response?.data?.message || 'Terjadi kesalahan saat generate laporan')
  } finally {
    isLoading.value = false
  }
}

const generateLaporanTahunan = async () => {
  if (!filterTahunan.value.tahun) {
    showToast('error', 'Silakan pilih tahun')
    return
  }
  
  isLoading.value = true
  currentPage.value = 1 // Reset ke halaman pertama
  
  try {
    const response = await api.post('/laporanTahunan', {
      tahun: filterTahunan.value.tahun
    })
    
    laporanData.value = formatDataLaporan(response.data.data)
    
    periodeLaporan.value = `Tahunan: ${filterTahunan.value.tahun}`
    
    if (laporanData.value.length === 0) {
      showToast('error', 'Tidak ada data untuk periode yang dipilih')
    } else {
      showToast('success', `Laporan tahunan berhasil digenerate: ${laporanData.value.length} data ditemukan`)
    }
    
  } catch (error) {
    console.error('Error generate laporan tahunan:', error)
    showToast('error', error.response?.data?.message || 'Terjadi kesalahan saat generate laporan')
  } finally {
    isLoading.value = false
  }
}

const exportToExcel = async () => {
  if (laporanData.value.length === 0) {
    showToast('error', 'Tidak ada data untuk diekspor')
    return
  }
  
  isExporting.value = true
  
  try {
    // Create CSV content
    const headers = ['No', 'Nama Warga', 'NIK', 'Jenis Surat', 'Tanggal', 'Status']
    const rows = laporanData.value.map((item, index) => [
      index + 1,
      item.user.nama,
      item.user.nik,
      item.jenis_surat,
      formatTanggal(item.createdAt),
      item.status
    ])
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `laporan-surat-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    showToast('success', 'Laporan berhasil diekspor ke CSV')
    
  } catch (error) {
    console.error('Error export:', error)
    showToast('error', 'Terjadi kesalahan saat mengekspor data')
  } finally {
    isExporting.value = false
  }
}

// Fungsi untuk download PDF
const downloadPDF = async () => {
  if (laporanData.value.length === 0) {
    showToast('error', 'Tidak ada data untuk diunduh')
    return
  }
  
  isGeneratingPDF.value = true
  
  try {
    // Membuat konten HTML untuk PDF
    const pdfContent = generatePDFContent()
    
    // Membuat elemen div untuk konversi
    const element = document.createElement('div')
    element.innerHTML = pdfContent
    
    // Konfigurasi PDF
    const opt = {
      margin: [10, 10, 10, 10],
      filename: `Laporan_Surat_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        logging: false,
        letterRendering: true,
        dpi: 192
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait',
        compress: true
      },
      pagebreak: { mode: 'avoid-all' }
    }
    
    // Generate PDF
    await html2pdf().set(opt).from(element).save()
    
    showToast('success', 'PDF berhasil diunduh')
    
  } catch (error) {
    console.error('Error generating PDF:', error)
    
    // Fallback jika html2pdf tidak tersedia
    if (error.message.includes('html2pdf is not defined')) {
      await downloadPDFFallback()
    } else {
      showToast('error', 'Terjadi kesalahan saat membuat PDF')
    }
  } finally {
    isGeneratingPDF.value = false
  }
}

// Fallback untuk download PDF jika html2pdf tidak tersedia
const downloadPDFFallback = async () => {
  try {
    // Membuat konten HTML
    const printContent = generatePDFContent()
    
    // Membuka jendela baru untuk print
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head>
          <title>Laporan PDF</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .status-badge { 
              padding: 4px 8px; 
              border-radius: 12px; 
              font-size: 11px; 
              font-weight: bold; 
              display: inline-block;
            }
            .summary-box { 
              background: #f9fafb; 
              padding: 15px; 
              border-radius: 8px; 
              margin-bottom: 20px;
            }
          </style>
        </head>
        <body>
          ${printContent}
          <script>
            // Auto print lalu close
            window.onload = function() {
              setTimeout(function() {
                window.print();
                setTimeout(function() {
                  window.close();
                }, 500);
              }, 500);
            }
          <\/script>
        </body>
      </html>
    `)
    printWindow.document.close()
    
  } catch (error) {
    console.error('Error fallback PDF:', error)
    showToast('error', 'Silakan install html2pdf.js untuk fitur PDF lengkap')
  }
}

// Fungsi untuk membuat konten PDF
const generatePDFContent = () => {
  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  
  // Hitung statistik untuk PDF
  const totalData = laporanData.value.length
  const disetujui = hitungStatus('selesai')
  const dalamProses = hitungStatus('pending')
  const ditolak = hitungStatus('ditolak')
  
  return `
    <div style="font-family: 'Arial', sans-serif; max-width: 210mm; padding: 20px;">
      <!-- Header -->
      <div style="text-align: center; border-bottom: 2px solid #10B981; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #1F2937; margin-bottom: 5px; font-size: 24px;">LAPORAN PENGAJUAN SURAT DESA</h1>
        <h2 style="color: #6B7280; font-size: 16px; font-weight: normal;">${periodeLaporan.value || 'Periode Tidak Ditentukan'}</h2>
        <p style="color: #9CA3AF; font-size: 14px; margin-top: 10px;">Dibuat pada: ${currentDate}</p>
      </div>
      
      <!-- Ringkasan Statistik -->
      <div style="margin-bottom: 30px; background: #F9FAFB; padding: 15px; border-radius: 8px;">
        <h3 style="color: #374151; margin-bottom: 15px; font-size: 18px;">Ringkasan Laporan</h3>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
          <div style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #3B82F6; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <p style="color: #6B7280; font-size: 14px; margin: 0;">Total Data</p>
            <p style="color: #1F2937; font-size: 24px; font-weight: bold; margin: 5px 0 0 0;">${totalData}</p>
          </div>
          <div style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #10B981; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <p style="color: #6B7280; font-size: 14px; margin: 0;">Disetujui</p>
            <p style="color: #1F2937; font-size: 24px; font-weight: bold; margin: 5px 0 0 0;">${disetujui}</p>
          </div>
          <div style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #F59E0B; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <p style="color: #6B7280; font-size: 14px; margin: 0;">Dalam Proses</p>
            <p style="color: #1F2937; font-size: 24px; font-weight: bold; margin: 5px 0 0 0;">${dalamProses}</p>
          </div>
          <div style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #EF4444; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <p style="color: #6B7280; font-size: 14px; margin: 0;">Ditolak</p>
            <p style="color: #1F2937; font-size: 24px; font-weight: bold; margin: 5px 0 0 0;">${ditolak}</p>
          </div>
        </div>
      </div>
      
      <!-- Statistik Persentase -->
      <div style="margin-bottom: 30px;">
        <h3 style="color: #374151; margin-bottom: 15px; font-size: 18px;">Statistik Persentase</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <div style="flex: 1; min-width: 150px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <span>Disetujui</span>
              <span>${totalData > 0 ? Math.round((disetujui / totalData) * 100) : 0}%</span>
            </div>
            <div style="height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
              <div style="height: 100%; width: ${totalData > 0 ? (disetujui / totalData) * 100 : 0}%; background: #10B981;"></div>
            </div>
          </div>
          <div style="flex: 1; min-width: 150px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <span>Dalam Proses</span>
              <span>${totalData > 0 ? Math.round((dalamProses / totalData) * 100) : 0}%</span>
            </div>
            <div style="height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
              <div style="height: 100%; width: ${totalData > 0 ? (dalamProses / totalData) * 100 : 0}%; background: #F59E0B;"></div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Tabel Data -->
      <div style="margin-bottom: 30px;">
        <h3 style="color: #374151; margin-bottom: 15px; font-size: 18px;">Detail Pengajuan Surat</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr style="background-color: #F3F4F6; color: #374151;">
              <th style="border: 1px solid #D1D5DB; padding: 10px; text-align: left; font-weight: bold;">No</th>
              <th style="border: 1px solid #D1D5DB; padding: 10px; text-align: left; font-weight: bold;">Nama Warga</th>
              <th style="border: 1px solid #D1D5DB; padding: 10px; text-align: left; font-weight: bold;">NIK</th>
              <th style="border: 1px solid #D1D5DB; padding: 10px; text-align: left; font-weight: bold;">Jenis Surat</th>
              <th style="border: 1px solid #D1D5DB; padding: 10px; text-align: left; font-weight: bold;">Tanggal</th>
              <th style="border: 1px solid #D1D5DB; padding: 10px; text-align: left; font-weight: bold;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${laporanData.value.map((item, index) => `
              <tr style="border-bottom: 1px solid #E5E7EB; ${index % 2 === 0 ? 'background-color: #fafafa;' : ''}">
                <td style="border: 1px solid #D1D5DB; padding: 8px;">${index + 1}</td>
                <td style="border: 1px solid #D1D5DB; padding: 8px;">${item.user.nama || 'N/A'}</td>
                <td style="border: 1px solid #D1D5DB; padding: 8px;">${item.user.nik || 'N/A'}</td>
                <td style="border: 1px solid #D1D5DB; padding: 8px;">${item.jenis_surat || 'Tidak diketahui'}</td>
                <td style="border: 1px solid #D1D5DB; padding: 8px;">${formatTanggal(item.createdAt)}</td>
                <td style="border: 1px solid #D1D5DB; padding: 8px;">
                  <span style="
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 11px;
                    font-weight: bold;
                    display: inline-block;
                    ${getStatusStyle(item.status)}
                  ">
                    ${item.status}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      
      <!-- Footer -->
      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #E5E7EB; text-align: center; color: #6B7280; font-size: 12px;">
        <p>Dokumen ini dihasilkan secara otomatis oleh Sistem Pengajuan Surat Desa</p>
        <p style="margin-top: 5px;">© ${new Date().getFullYear()} Desa Digital - Hak Cipta Dilindungi</p>
      </div>
    </div>
  `
}

// Fungsi untuk mendapatkan style status
const getStatusStyle = (status) => {
  const styles = {
    'Selesai': 'background-color: #D1FAE5; color: #065F46;',
    'Dalam Proses': 'background-color: #FEF3C7; color: #92400E;',
    'Ditolak': 'background-color: #FEE2E2; color: #991B1B;',
    'Menunggu': 'background-color: #DBEAFE; color: #1E40AF;'
  }
  return styles[status] || 'background-color: #F3F4F6; color: #374151;'
}

// Fungsi untuk print laporan
const printLaporan = () => {
  if (laporanData.value.length === 0) {
    showToast('error', 'Tidak ada data untuk dicetak')
    return
  }
  
  const printWindow = window.open('', '_blank')
  const printContent = generatePDFContent()
  
  printWindow.document.write(`
    <html>
      <head>
        <title>Cetak Laporan Surat</title>
        <style>
          @media print {
            @page { margin: 20mm; }
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .status-badge { 
              padding: 4px 8px; 
              border-radius: 12px; 
              font-size: 11px; 
              font-weight: bold; 
              display: inline-block;
            }
            .summary-box { 
              background: #f9fafb; 
              padding: 15px; 
              border-radius: 8px; 
              margin-bottom: 20px;
            }
            .no-print { display: none; }
          }
          @page {
            size: A4;
            margin: 20mm;
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="text-align: center; padding: 20px; background: #f8fafc;">
          <h3>Mencetak Laporan...</h3>
          <p>Harap tunggu hingga dialog print muncul.</p>
          <button onclick="window.print()" style="padding: 10px 20px; background: #3b82f6; color: white; border: none; border-radius: 5px; cursor: pointer;">
            Klik jika tidak otomatis
          </button>
        </div>
        ${printContent}
        <script>
          // Auto print
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 1000);
          }
        <\/script>
      </body>
    </html>
  `)
  printWindow.document.close()
  
  showToast('success', 'Membuka jendela cetak...')
}

// Load statistik dashboard
const loadDashboardStatistik = async () => {
  try {
    const response = await api.get('/countDashboard')
    if (response.data.data) {
      statistikDashboard.value = {
        surat_masuk: response.data.data.surat_masuk || 0,
        suratAcc: response.data.data.suratAcc || 0,
        tolakSurat: response.data.data.tolakSurat || 0,
        jmlh_user: response.data.data.jmlh_user || 0
      }
    }
  } catch (error) {
    console.error('Error loading dashboard statistik:', error)
    showToast('error', 'Gagal memuat statistik dashboard')
  }
}

// Lifecycle
onMounted(() => {
  // Set default tanggal untuk filter harian (hari ini)
  const today = new Date().toISOString().split('T')[0]
  filterHarian.value.tanggal = today
  
  // Set default tahun untuk filter tahunan (tahun ini)
  const currentYear = new Date().getFullYear()
  filterTahunan.value.tahun = currentYear
  filterBulanan.value.tahun = currentYear
  filterBulanan.value.bulan = new Date().getMonth() + 1
  
  // Set default mingguan (minggu ini)
  const now = new Date()
  const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
  const endOfWeek = new Date(now.setDate(now.getDate() + 6))
  
  filterMingguan.value.mulai = startOfWeek.toISOString().split('T')[0]
  filterMingguan.value.sampai = endOfWeek.toISOString().split('T')[0]
  
  // Load dashboard statistik
  loadDashboardStatistik()
  
  // Cek apakah html2pdf tersedia
  if (typeof html2pdf === 'undefined') {
    console.warn('html2pdf.js tidak ditemukan, akan menggunakan metode fallback')
  }
})
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}

/* Toast animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>