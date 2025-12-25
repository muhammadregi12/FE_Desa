<template>
  <DefaultLayout>
    <main class="p-3 sm:p-4 md:p-6">
      <!-- Header -->
      <div class="mb-6 md:mb-8">
        <div class="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">Proses Verifikasi Surat</h1>
            <p class="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">Verifikasi dan tindaklanjuti pengajuan surat warga</p>
          </div>
        </div>
      </div>

      <!-- Statistik Cards - Responsive -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 md:mb-8">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 sm:p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-blue-100 text-xs sm:text-sm font-medium">Total Pengajuan</p>
              <p class="text-xl sm:text-2xl font-bold mt-1">{{ totalPengajuan }}</p>
            </div>
            <div class="p-2 sm:p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <div class="mt-3 sm:mt-4 text-xs sm:text-sm text-blue-100">Semua waktu</div>
        </div>

        <div class="bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-lg p-4 sm:p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-emerald-100 text-xs sm:text-sm font-medium">Disetujui</p>
              <p class="text-xl sm:text-2xl font-bold mt-1">{{ statistik.disetujui }}</p>
            </div>
            <div class="p-2 sm:p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="mt-3 sm:mt-4 text-xs sm:text-sm text-emerald-100">{{ statistik.persenDisetujui }}% dari total</div>
        </div>

        <div class="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-lg p-4 sm:p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-red-100 text-xs sm:text-sm font-medium">Ditolak</p>
              <p class="text-xl sm:text-2xl font-bold mt-1">{{ statistik.ditolak }}</p>
            </div>
            <div class="p-2 sm:p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
          <div class="mt-3 sm:mt-4 text-xs sm:text-sm text-red-100">{{ statistik.persenDitolak }}% dari total</div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-xl p-4 sm:p-6">
        <!-- Header with Filters -->
        <div class="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center justify-between mb-6">
          <div class="flex items-center">
            <h3 class="text-lg sm:text-xl font-bold text-gray-800">Pengajuan Menunggu Verifikasi</h3>
            <span class="ml-2 sm:ml-3 px-2 sm:px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
              {{ filteredVerifications.length }} DATA
            </span>
          </div>
          
          <!-- Filter Options - Responsive Stack -->
          <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <div class="grid grid-cols-2 sm:flex gap-2">
              <select 
                v-model="statusFilter"
                class="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-emerald-500 focus:border-emerald-500 min-w-[140px]"
                @change="fetchSuratData"
              >
                <option value="all">Semua Status</option>
                <option value="pending">Pending</option>
                <option value="selesai">Selesai</option>
                <option value="ditolak">Ditolak</option>
              </select>
              
              <select 
                v-model="jenisFilter"
                class="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-emerald-500 focus:border-emerald-500 min-w-[140px]"
              >
                <option value="all">Semua Jenis</option>
                <option value="Keterangan">Keterangan</option>
                <option value="Domisili">Domisili</option>
                <option value="Tidak Mampu">Tidak Mampu</option>
                <option value="Usaha">Usaha</option>
              </select>
            </div>
            
            <select 
              v-model="sortBy"
              class="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
            </select>
          </div>
        </div>
        
        <!-- Loading State -->
        <div v-if="loading" class="text-center py-8 sm:py-12">
          <div class="inline-flex items-center justify-center">
            <div class="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-emerald-600"></div>
          </div>
          <p class="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base">Memuat data pengajuan...</p>
        </div>
        
        <!-- Error State -->
        <div v-else-if="error" class="text-center py-8 sm:py-12">
          <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-red-100 rounded-full mb-3 sm:mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h4 class="text-base sm:text-lg font-semibold text-gray-700 mb-2">Gagal memuat data</h4>
          <p class="text-gray-500 text-sm sm:text-base max-w-md mx-auto mb-4 sm:mb-6">{{ error }}</p>
          <button 
            @click="fetchSuratData"
            class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-200 font-medium text-sm sm:text-base"
          >
            Coba Lagi
          </button>
        </div>
        
        <!-- Table Container -->
        <div v-else class="border border-gray-200 rounded-xl overflow-hidden">
          <!-- Desktop Table -->
          <div class="hidden md:block overflow-x-auto">
            <table class="w-full min-w-[800px]">
              <thead class="bg-gray-50">
                <tr class="text-left text-gray-600 text-sm">
                  <th class="py-3 px-4 font-semibold border-b">Warga</th>
                  <th class="py-3 px-4 font-semibold border-b">Jenis Surat</th>
                  <th class="py-3 px-4 font-semibold border-b">Tanggal</th>
                  <th class="py-3 px-4 font-semibold border-b">Status</th>
                  <th class="py-3 px-4 font-semibold border-b text-center">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr 
                  v-for="item in currentPageData" 
                  :key="item._id" 
                  class="hover:bg-gray-50 transition duration-150"
                >
                  <td class="py-4 px-4">
                    <div class="flex items-center">
                      <div class="relative">
                        <div class="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                          {{ getInitial(item.user_id.name) }}
                        </div>
                        <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div class="ml-3">
                        <p class="font-semibold text-gray-800 text-sm">{{ item.user_id.name || 'N/A' }}</p>
                        <div class="flex items-center text-xs text-gray-500 mt-0.5">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          NIK: {{ item.user_id.nik }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex items-center">
                      <div class="p-2 rounded-lg mr-3" :class="getTypeBackground(item.jenis_surat)">
                        <component :is="getTypeIcon(item.jenis_surat)" class="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p class="font-medium text-gray-800 text-sm">{{ item.jenis_surat }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div>
                      <p class="text-gray-700 font-medium text-sm">{{ formatDate(item.createdAt) }}</p>
                      <p class="text-xs text-gray-500">{{ formatTime(item.createdAt) }}</p>
                      <div class="flex items-center text-xs text-gray-400 mt-1">
                        <ClockIcon class="h-3 w-3 mr-1" />
                        {{ getDuration(item.createdAt) }}
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex flex-col space-y-1">
                      <span class="px-3 py-1 rounded-full text-xs font-medium" :class="getStatusClass(item.status_surat)">
                        {{ getStatusText(item.status_surat) }}
                      </span>
                      <span v-if="isPriority(item.createdAt)" class="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs w-fit">
                        Prioritas Tinggi
                      </span>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex justify-center space-x-1">
                      <button 
                        @click="openDetailModal(item)"
                        class="p-1.5 sm:p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                        title="Detail"
                      >
                        <EyeIcon class="h-4 w-4 sm:h-5 sm:w-5" />
                      </button>
                      <button 
                        @click="approveSubmission(item._id)"
                        class="p-1.5 sm:p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                        title="Setujui"
                        :disabled="processing"
                        v-if="!isStatusSelesai(item.status_surat)"
                      >
                        <CheckCircleIcon class="h-4 w-4 sm:h-5 sm:w-5" :class="{'opacity-50': processing}" />
                      </button>
                      <button 
                        @click="openRejectModal(item)"
                        class="p-1.5 sm:p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition duration-200"
                        title="Tolak"
                        :disabled="processing"
                        v-if="!isStatusSelesai(item.status_surat)"
                      >
                        <XCircleIcon class="h-4 w-4 sm:h-5 sm:w-5" :class="{'opacity-50': processing}" />
                      </button>
                      <!-- Tombol Cetak PDF hanya muncul jika status selesai -->
                      <button 
                        @click="downloadPDF(item._id)"
                        class="p-1.5 sm:p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition duration-200"
                        title="Cetak PDF"
                        :disabled="processingDownload"
                        v-if="isStatusSelesai(item.status_surat)"
                      >
                        <svg v-if="processingDownload" class="animate-spin h-4 w-4 sm:h-5 sm:w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <!-- Mobile Card View -->
          <div class="md:hidden space-y-3 p-3">
            <div 
              v-for="item in currentPageData" 
              :key="item._id"
              class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
            >
              <!-- Card Header -->
              <div class="flex items-start justify-between mb-3">
                <div class="flex items-center">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                    {{ getInitial(item.user_id.name) }}
                  </div>
                  <div class="ml-3">
                    <h4 class="font-semibold text-gray-800 text-sm">{{ item.user_id.name || 'N/A' }}</h4>
                    <p class="text-xs text-gray-500 mt-0.5">NIK: {{ item.user_id.nik }}</p>
                  </div>
                </div>
                <span class="px-2 py-1 rounded-full text-xs font-medium" :class="getStatusClass(item.status_surat)">
                  {{ getStatusText(item.status_surat) }}
                </span>
              </div>
              
              <!-- Card Details -->
              <div class="space-y-2 mb-4">
                <div class="flex items-center">
                  <div class="p-1.5 rounded-lg mr-2" :class="getTypeBackground(item.jenis_surat)">
                    <component :is="getTypeIcon(item.jenis_surat)" class="h-3.5 w-3.5 text-white" />
                  </div>
                  <span class="text-sm text-gray-700">{{ item.jenis_surat }}</span>
                </div>
                
                <div class="flex items-center text-xs text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ formatDate(item.createdAt) }}
                </div>
                
                <div class="flex items-center text-xs text-gray-500">
                  <ClockIcon class="h-3.5 w-3.5 mr-1.5" />
                  {{ getDuration(item.createdAt) }}
                </div>
                
                <div v-if="isPriority(item.createdAt)" class="inline-block px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs">
                  Prioritas Tinggi
                </div>
              </div>
              
              <!-- Card Actions -->
              <div class="flex justify-end space-x-2 pt-3 border-t border-gray-100">
                <button 
                  @click="openDetailModal(item)"
                  class="p-1.5 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                  title="Detail"
                >
                  <EyeIcon class="h-4 w-4" />
                </button>
                <button 
                  @click="approveSubmission(item._id)"
                  class="p-1.5 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                  title="Setujui"
                  :disabled="processing"
                  v-if="!isStatusSelesai(item.status_surat)"
                >
                  <CheckCircleIcon class="h-4 w-4" :class="{'opacity-50': processing}" />
                </button>
                <button 
                  @click="openRejectModal(item)"
                  class="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition duration-200"
                  title="Tolak"
                  :disabled="processing"
                  v-if="!isStatusSelesai(item.status_surat)"
                >
                  <XCircleIcon class="h-4 w-4" :class="{'opacity-50': processing}" />
                </button>
                <!-- Tombol Cetak PDF hanya muncul jika status selesai -->
                <button 
                  @click="downloadPDF(item._id)"
                  class="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition duration-200"
                  title="Cetak PDF"
                  :disabled="processingDownload"
                  v-if="isStatusSelesai(item.status_surat)"
                >
                  <svg v-if="processingDownload" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          <!-- Empty State -->
          <div v-if="filteredVerifications.length === 0 && !loading && !error" class="text-center py-8 sm:py-12">
            <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 rounded-full mb-3 sm:mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 class="text-base sm:text-lg font-semibold text-gray-700 mb-2">Semua pengajuan telah diproses!</h4>
            <p class="text-gray-500 text-sm sm:text-base max-w-md mx-auto mb-4 sm:mb-6">
              Tidak ada pengajuan surat yang menunggu verifikasi saat ini. Semua permohonan telah ditindaklanjuti.
            </p>
            <button 
              @click="fetchSuratData"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition duration-200 font-medium text-sm sm:text-base"
            >
              Refresh Data
            </button>
          </div>
        </div>
        
        <!-- Pagination -->
        <div v-if="filteredVerifications.length > 0 && !loading && !error" class="mt-6 flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
          <div class="text-xs sm:text-sm text-gray-500">
            Menampilkan <span class="font-medium">{{ startIndex + 1 }}-{{ endIndex }}</span> dari 
            <span class="font-medium">{{ filteredVerifications.length }}</span> pengajuan
          </div>
          <div class="flex flex-wrap gap-1 sm:gap-2">
            <button 
              @click="prevPage"
              :disabled="currentPage === 1"
              :class="[
                'px-3 py-1 border border-gray-300 rounded-lg text-xs sm:text-sm',
                currentPage === 1 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'text-gray-700 hover:bg-gray-50'
              ]"
            >
              Previous
            </button>
            
            <button 
              v-for="page in visiblePages"
              :key="page"
              @click="goToPage(page)"
              :class="[
                'px-3 py-1 border border-gray-300 rounded-lg text-xs sm:text-sm',
                currentPage === page 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                  : 'text-gray-700 hover:bg-gray-50'
              ]"
            >
              {{ page }}
            </button>
            
            <button 
              @click="nextPage"
              :disabled="currentPage === totalPages"
              :class="[
                'px-3 py-1 border border-gray-300 rounded-lg text-xs sm:text-sm',
                currentPage === totalPages 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'text-gray-700 hover:bg-gray-50'
              ]"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <!-- Modal Detail -->
      <div v-if="showDetailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div class="p-4 sm:p-6">
            <!-- Modal Header -->
            <div class="flex justify-between items-center mb-4 sm:mb-6">
              <h3 class="text-lg sm:text-xl font-bold text-gray-800">Detail Pengajuan</h3>
              <button @click="showDetailModal = false" class="text-gray-400 hover:text-gray-600">
                <XMarkIcon class="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>
            
            <!-- Detail Content -->
            <div v-if="selectedSubmission" class="space-y-4 sm:space-y-6">
              <!-- User Info -->
              <div class="bg-gray-50 rounded-xl p-3 sm:p-4">
                <div class="flex flex-col sm:flex-row items-start sm:items-center">
                  <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl mb-3 sm:mb-0 sm:mr-4">
                    {{ getInitial(selectedSubmission.data_surat?.nama) }}
                  </div>
                  <div class="flex-1">
                    <h4 class="text-base sm:text-lg font-bold text-gray-800">{{ selectedSubmission.data_surat?.nama || 'N/A' }}</h4>
                    <p class="text-xs sm:text-sm text-gray-600">NIK: {{ selectedSubmission.data_surat?.nik || 'N/A' }}</p>
                    <div class="flex items-center mt-1 text-xs sm:text-sm text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {{ selectedSubmission.data_surat?.alamat || 'Alamat tidak tersedia' }}
                    </div>
                    <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 text-xs text-gray-600">
                      <div>
                        <span class="font-medium">Tempat/Tgl Lahir:</span> 
                        {{ selectedSubmission.data_surat?.tempat_lahir || 'N/A' }}, {{ formatDate(selectedSubmission.data_surat?.tanggal_lahir) }}
                      </div>
                      <div>
                        <span class="font-medium">Jenis Kelamin:</span> 
                        {{ selectedSubmission.data_surat?.jenis_kelamin || 'N/A' }}
                      </div>
                      <div>
                        <span class="font-medium">Agama:</span> 
                        {{ selectedSubmission.data_surat?.agama || 'N/A' }}
                      </div>
                      <div>
                        <span class="font-medium">Pendidikan:</span> 
                        {{ selectedSubmission.data_surat?.pendidikan || 'N/A' }}
                      </div>
                      <div>
                        <span class="font-medium">Pekerjaan:</span> 
                        {{ selectedSubmission.data_surat?.pekerjaan || 'N/A' }}
                      </div>
                      <div>
                        <span class="font-medium">Kewarganegaraan:</span> 
                        {{ selectedSubmission.data_surat?.kewarganegaraan || 'N/A' }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Data Ayah (jika ada) -->
              <div v-if="selectedSubmission.jenis_surat === 'Surat Keterangan Tidak Mampu' || selectedSubmission.jenis_surat === 'Surat Keterangan Penghasilan Orang Tua'" class="bg-blue-50 rounded-xl p-3 sm:p-4 border border-blue-100">
                <h4 class="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Data Ayah
                </h4>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Nama Lengkap</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_namaAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">NIK</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_nikAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Tempat Lahir</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_tempatLahirAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Tanggal Lahir</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ formatDate(selectedSubmission.data_surat?.ayah_tanggalLahirAyah) }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Jenis Kelamin</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_jenisKelaminAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Agama</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_agamaAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Pekerjaan</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_pekerjaanAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">Kewarganegaraan</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_kewarganegaraanAyah || 'N/A' }}</p>
                    </div>
                  </div>
                  
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-medium text-gray-600 mb-1">Alamat</label>
                    <div class="p-2 bg-white rounded border border-blue-100">
                      <p class="text-sm text-gray-800">{{ selectedSubmission.data_surat?.ayah_alamatAyah || 'N/A' }}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Submission Details -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Jenis Surat</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div class="flex items-center">
                      <div class="p-2 rounded-lg mr-3" :class="getTypeBackground(selectedSubmission.jenis_surat)">
                        <component :is="getTypeIcon(selectedSubmission.jenis_surat)" class="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      <div>
                        <p class="font-medium text-gray-800 text-sm sm:text-base">{{ selectedSubmission.jenis_surat }}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                
                <div>
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Tanggal Pengajuan</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p class="font-medium text-gray-800 text-sm sm:text-base">{{ formatDate(selectedSubmission.createdAt) }}</p>
                    <p class="text-xs text-gray-500">{{ formatTime(selectedSubmission.createdAt) }}</p>
                  </div>
                </div>
                
                
                <div class="sm:col-span-2">
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Alasan Pengajuan</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p class="text-gray-800 text-sm sm:text-base">{{ selectedSubmission.keperluan || 'Tidak ada keterangan tambahan' }}</p>
                  </div>
                </div>

                <!-- Catatan Admin (jika ada) -->
                <div class="sm:col-span-2" v-if="selectedSubmission.catatan_admin">
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Catatan Admin</label>
                  <div class="p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <p class="text-gray-800 text-sm sm:text-base">{{ selectedSubmission.catatan_admin }}</p>
                  </div>
                </div>

                <!-- No Surat (jika sudah ada) -->
                <div class="sm:col-span-2" v-if="selectedSubmission.no_surat">
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Nomor Surat</label>
                  <div class="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p class="font-mono text-gray-800 text-sm sm:text-base">{{ selectedSubmission.no_surat }}</p>
                  </div>
                </div>
              </div>
              
              <!-- Actions -->
              <div class="pt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
                <!-- Tombol Cetak PDF hanya muncul jika status selesai -->
                <button 
                  v-if="isStatusSelesai(selectedSubmission.status_surat)"
                  @click="downloadPDF(selectedSubmission._id)"
                  class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center text-sm sm:text-base"
                  :disabled="processingDownload"
                >
                  <svg v-if="processingDownload" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {{ processingDownload ? 'Memproses...' : 'Cetak PDF' }}
                </button>

                <button 
                  @click="showDetailModal = false"
                  class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm sm:text-base"
                >
                  Tutup
                </button>
                
                <!-- Tombol Setujui hanya muncul jika status belum selesai -->
                <button 
                  v-if="!isStatusSelesai(selectedSubmission.status_surat)"
                  @click="approveSubmission(selectedSubmission._id)"
                  class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm sm:text-base"
                  :disabled="processing"
                >
                  Setujui Pengajuan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Penolakan -->
      <div v-if="showRejectModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div class="p-4 sm:p-6">
            <!-- Modal Header -->
            <div class="flex justify-between items-center mb-4 sm:mb-6">
              <h3 class="text-lg sm:text-xl font-bold text-gray-800">Tolak Pengajuan</h3>
              <button @click="closeRejectModal" class="text-gray-400 hover:text-gray-600">
                <XMarkIcon class="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>
            
            <!-- Reject Content -->
            <div v-if="rejectionData">
              <p class="text-gray-600 mb-4 text-sm sm:text-base">
                Anda akan menolak pengajuan dari 
                <span class="font-semibold">{{ rejectionData.user?.name }}</span>.
                Berikan alasan penolakan:
              </p>
              
              <div class="space-y-4">
                <!-- Alasan Penolakan -->
                <div>
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Alasan Penolakan</label>
                  <select 
                    v-model="rejectionReason"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base"
                  >
                    <option value="" disabled>Pilih alasan</option>
                    <option value="data_tidak_lengkap">Data tidak lengkap</option>
                    <option value="dokumen_tidak_valid">Dokumen tidak valid</option>
                    <option value="tidak_memenuhi_syarat">Tidak memenuhi syarat</option>
                    <option value="data_salah">Data salah/tidak sesuai</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>
                
                <!-- Catatan Tambahan -->
                <div v-if="rejectionReason === 'lainnya' || showAdditionalNote">
                  <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Catatan Tambahan</label>
                  <textarea 
                    v-model="additionalNotes"
                    rows="3"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base"
                    placeholder="Jelaskan alasan penolakan secara detail..."
                  ></textarea>
                </div>
                
                <!-- Konfirmasi -->
                <div class="bg-red-50 border border-red-200 rounded-xl p-3 sm:p-4">
                  <div class="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 text-red-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0l-7.866 8.5c-.77.833-.192 2.5 1.732 2.5z" />
                    </svg>
                    <p class="text-xs sm:text-sm text-red-700">
                      Penolakan akan mengirim notifikasi ke warga dan tidak dapat dibatalkan. 
                      Pastikan alasan penolakan sudah tepat.
                    </p>
                  </div>
                </div>
              </div>
              
              <!-- Actions -->
              <div class="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
                <button 
                  @click="closeRejectModal"
                  class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm sm:text-base"
                  :disabled="processing"
                >
                  Batal
                </button>
                <button 
                  @click="confirmRejection"
                  :disabled="!rejectionReason || processing"
                  :class="[
                    'px-4 py-2 rounded-lg text-white font-medium text-sm sm:text-base',
                    !rejectionReason || processing
                      ? 'bg-red-400 cursor-not-allowed' 
                      : 'bg-red-600 hover:bg-red-700'
                  ]"
                >
                  <span v-if="processing" class="flex items-center justify-center">
                    <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Memproses...
                  </span>
                  <span v-else>Tolak Pengajuan</span>
                </button>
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
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../axios'
import { 
  ClockIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  EyeIcon,
  HomeIcon,
  UserGroupIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()

// State
const suratData = ref([])
const statusFilter = ref('all')
const jenisFilter = ref('all')  
const sortBy = ref('newest')
const showDetailModal = ref(false)
const showRejectModal = ref(false)
const selectedSubmission = ref(null)
const rejectionData = ref(null)
const rejectionReason = ref('')
const additionalNotes = ref('')
const showAdditionalNote = ref(false)
const loading = ref(false)
const processing = ref(false)
const loadingUserData = ref(false)
const error = ref('')
const processingDownload = ref(false)

// Statistik Dashboard
const statistikDashboard = ref({
  surat_masuk: 0,
  suratAcc: 0,
  tolakSurat: 0,
  jmlh_user: 0
})

// Pagination
const currentPage = ref(1)
const itemsPerPage = ref(10)

// Toast notifications
const showSuccessToast = ref(false)
const showErrorToast = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Computed Properties
const totalPengajuan = computed(() => {
  return statistikDashboard.value.surat_masuk + 
         statistikDashboard.value.suratAcc + 
         statistikDashboard.value.tolakSurat
})

const statistik = computed(() => {
  const total = totalPengajuan.value
  return {
    disetujui: statistikDashboard.value.suratAcc,
    ditolak: statistikDashboard.value.tolakSurat,
    persenDisetujui: total > 0 ? Math.round((statistikDashboard.value.suratAcc / total) * 100) : 0,
    persenDitolak: total > 0 ? Math.round((statistikDashboard.value.tolakSurat / total) * 100) : 0
  }
})

// Filter data berdasarkan status dan jenis
const filteredVerifications = computed(() => {
  let filtered = [...suratData.value]
  
  // Filter berdasarkan status
  if (statusFilter.value !== 'all') {
    filtered = filtered.filter(item => {
      if (!item.status_surat) return false;
      
      const status = item.status_surat.toLowerCase();
      const filterStatus = statusFilter.value.toLowerCase();
      
      const statusMap = {
        'pending': ['pending', 'menunggu', 'waiting'],
        'selesai': ['selesai', 'approved', 'disetujui', 'completed'],
        'ditolak': ['ditolak', 'rejected']
      };
      
      return statusMap[filterStatus]?.includes(status) || status === filterStatus;
    });
  }
  
  // Filter berdasarkan jenis surat
  if (jenisFilter.value !== 'all') {
    filtered = filtered.filter(item => {
      return item.jenis_surat === jenisFilter.value;
    });
  }
  
  // Sort berdasarkan tanggal
  if (sortBy.value === 'newest') {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy.value === 'oldest') {
    filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }
  
  return filtered;
});

// Pagination computed
const totalPages = computed(() => {
  return Math.ceil(filteredVerifications.value.length / itemsPerPage.value)
})

const currentPageData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredVerifications.value.slice(start, end)
})

const startIndex = computed(() => {
  return (currentPage.value - 1) * itemsPerPage.value
})

const endIndex = computed(() => {
  return Math.min(currentPage.value * itemsPerPage.value, filteredVerifications.value.length)
})

// Pagination terbatas untuk mobile
const visiblePages = computed(() => {
  const pages = []
  const maxVisible = window.innerWidth < 640 ? 3 : 5
  
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

// Helper Functions
const getInitial = (name) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}

const getTypeIcon = (jenisSurat) => {
  const icons = {
    'domisili': HomeIcon,
    'tidak_mampu': UserGroupIcon,
    'usaha': BriefcaseIcon
  }
  return icons[jenisSurat] || DocumentTextIcon
}

const getTypeBackground = (jenisSurat) => {
  const backgrounds = {
    'domisili': 'bg-emerald-500',
    'tidak_mampu': 'bg-blue-500',
    'usaha': 'bg-amber-500'
  }
  return backgrounds[jenisSurat] || 'bg-gray-500'
}

const getStatusText = (status) => {
  if (!status) return 'Tidak Diketahui'
  
  const statusLower = status.toLowerCase()
  
  if (statusLower.includes('pending') || statusLower.includes('menunggu')) {
    return 'Menunggu Verifikasi'
  } else if (statusLower.includes('selesai') || statusLower.includes('approved') || statusLower.includes('disetujui')) {
    return 'Selesai'
  } else if (statusLower.includes('ditolak') || statusLower.includes('rejected')) {
    return 'Ditolak'
  }
  
  return status
}

const getStatusClass = (status) => {
  if (!status) return 'bg-gray-100 text-gray-800'
  
  const statusLower = status.toLowerCase()
  
  if (statusLower.includes('pending') || statusLower.includes('menunggu')) {
    return 'bg-amber-100 text-amber-800'
  } else if (statusLower.includes('selesai') || statusLower.includes('approved') || statusLower.includes('disetujui')) {
    return 'bg-emerald-100 text-emerald-800'
  } else if (statusLower.includes('ditolak') || statusLower.includes('rejected')) {
    return 'bg-red-100 text-red-800'
  }
  
  return 'bg-gray-100 text-gray-800'
}

// Fungsi untuk mengecek apakah status selesai
const isStatusSelesai = (status) => {
  if (!status) return false
  const statusLower = status.toLowerCase()
  return statusLower.includes('selesai') || 
         statusLower.includes('approved') || 
         statusLower.includes('disetujui')
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

const formatTime = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getDuration = (dateString) => {
  if (!dateString) return 'N/A'
  const now = new Date()
  const created = new Date(dateString)
  const diffMs = now - created
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    if (diffHours === 0) {
      const diffMinutes = Math.floor(diffMs / (1000 * 60))
      return `${diffMinutes} menit lalu`
    }
    return `${diffHours} jam lalu`
  }
  return `${diffDays} hari lalu`
}

const isPriority = (dateString) => {
  if (!dateString) return false
  const created = new Date(dateString)
  const now = new Date()
  const diffDays = Math.floor((now - created) / (1000 * 60 * 60 * 24))
  return diffDays >= 3
}

// API Methods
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
  }
}

const fetchSuratData = async () => {
  try {
    loading.value = true
    error.value = ''
    
    const response = await api.get('/getSurat')
    
    if (response.data.message === 'success') {
      suratData.value = response.data.data
    } else {
      throw new Error(response.data.message || 'Gagal mengambil data')
    }
  } catch (err) {
    console.error('Error fetching surat data:', err)
    error.value = err.response?.data?.message || err.message || 'Gagal memuat data pengajuan'
    showToast('error', error.value)
  } finally {
    loading.value = false
  }
}

const downloadPDF = async (suratId) => {
  try {
    processingDownload.value = true
    
    const response = await api.get(`/pdf/${suratId}`, {
      responseType: 'blob'
    })
    
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    
    const contentDisposition = response.headers['content-disposition']
    let filename = 'surat-keterangan.pdf'
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="(.+)"/)
      if (filenameMatch && filenameMatch.length === 2) {
        filename = filenameMatch[1]
      }
    }
    
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    
    link.remove()
    window.URL.revokeObjectURL(url)
    
    showToast('success', 'PDF berhasil diunduh')
    
  } catch (error) {
    console.error('Error downloading PDF:', error)
    showToast('error', 'Gagal mengunduh PDF')
  } finally {
    processingDownload.value = false
  }
}

const rejectSurat = async (suratId, catatan) => {
  try {
    processing.value = true
    
    const response = await api.put(`/tolakSurat/${suratId}`, {
      catatan_admin: catatan
    })
    
    if (response.data.message === 'success') {
      await fetchSuratData()
      await loadDashboardStatistik()
      showToast('success', 'Pengajuan berhasil ditolak')
      return true
    } else {
      throw new Error(response.data.message || 'Gagal menolak pengajuan')
    }
  } catch (err) {
    console.error('Error rejecting surat:', err)
    const errorMsg = err.response?.data?.message || 'Gagal menolak pengajuan'
    showToast('error', errorMsg)
    return false
  } finally {
    processing.value = false
  }
}

// Methods
const openDetailModal = async (item) => {
  selectedSubmission.value = item
  showDetailModal.value = true
}

const openRejectModal = (item) => {
  rejectionData.value = item
  rejectionReason.value = ''
  additionalNotes.value = ''
  showRejectModal.value = true
}

const closeRejectModal = () => {
  if (!processing.value) {
    showRejectModal.value = false
    rejectionData.value = null
    rejectionReason.value = ''
    additionalNotes.value = ''
  }
}

const approveSubmission = (id) => {
  router.push({
    path: '/acc/surat',
    query: { id: id }
  })
}

const confirmRejection = async () => {
  if (!rejectionReason.value || !rejectionData.value) return
  
  let catatan = rejectionReason.value
  if (rejectionReason.value === 'lainnya') {
    catatan = additionalNotes.value
  } else if (additionalNotes.value) {
    catatan = `${rejectionReason.value} - ${additionalNotes.value}`
  }
  
  const success = await rejectSurat(rejectionData.value._id, catatan)
  
  if (success) {
    closeRejectModal()
  }
}

const showToast = (type, message) => {
  if (type === 'success') {
    successMessage.value = message
    showSuccessToast.value = true
    setTimeout(() => {
      showSuccessToast.value = false
    }, 3000)
  } else {
    errorMessage.value = message
    showErrorToast.value = true
    setTimeout(() => {
      showErrorToast.value = false
    }, 3000)
  }
}

// Pagination methods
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

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

// Lifecycle
onMounted(() => {
  fetchSuratData()
  loadDashboardStatistik()
})

// Watch for filter changes to reset page
watch([statusFilter, jenisFilter, sortBy], () => {
  currentPage.value = 1
})
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}

/* Smooth transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* Loading animation */
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .mobile-card {
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  }
  
  .mobile-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  }
}
</style>