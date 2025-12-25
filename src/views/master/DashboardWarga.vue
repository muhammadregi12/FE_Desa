<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Header Dashboard -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Dashboard Pelayanan Desa</h1>
            <p class="text-gray-600 mt-2">Sistem Pengajuan Surat Digital</p>
          </div>
          <div class="flex items-center space-x-4 mt-4 md:mt-0">
            <div class="relative group">
              <router-link to="/pengajuan">
                <button class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-200 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Ajukan Surat Baru
                </button>
              </router-link>
            </div>
            <div class="relative">
              <div class="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg cursor-pointer hover:shadow-xl transition duration-300">
                {{ userName.charAt(0) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Welcome Card -->
      <div class="relative bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 rounded-2xl shadow-2xl p-6 md:p-8 text-white mb-8 overflow-hidden">
        <!-- Background Pattern -->
        <div class="absolute inset-0 opacity-10">
          <div class="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
          <div class="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
        </div>
        
        <!-- Content -->
        <div class="relative z-10">
          <div class="flex flex-col md:flex-row md:items-center justify-between">
            <div class="mb-6 md:mb-0 md:mr-8">
              <div class="flex items-center space-x-4 mb-4">
                <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <div>
                  <p class="text-green-100 text-sm">Selamat datang di</p>
                  <h2 class="text-2xl md:text-3xl font-bold mt-1">SIDESA - Desa Digital</h2>
                </div>
              </div>
              
              <p class="text-green-100 mb-4 max-w-2xl">
                Selamat datang kembali, <span class="text-white font-semibold underline underline-offset-4">{{ userName }}</span>!
                Pantau status pengajuan surat Anda dan kelola kebutuhan administrasi desa dengan mudah.
              </p>
              
              <div class="flex flex-wrap gap-3">
                <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span class="text-sm">{{ new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</span>
                </div>
                <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span class="text-sm">{{ new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }} WIB</span>
                </div>
              </div>
            </div>
            
            <div class="hidden md:block">
              <div class="w-32 h-32 relative">
                <div class="absolute inset-0 rounded-full border-4 border-white/30 animate-pulse"></div>
                <div class="absolute inset-4 rounded-full border-4 border-white/50 animate-ping"></div>
                <div class="absolute inset-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistik Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div
          v-for="stat in stats"
          :key="stat.title"
          class="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition duration-300 ease-in-out hover:-translate-y-1"
        >
          <div class="flex justify-between items-start">
            <div>
              <p class="text-gray-500 text-sm font-medium mb-1">{{ stat.title }}</p>
              <p class="text-3xl font-bold" :class="stat.textColor">{{ stat.value }}</p>
              <p class="text-xs text-gray-400 mt-2">{{ stat.description }}</p>
            </div>
            <div class="p-3 rounded-full" :class="stat.bgColor">
              <component :is="stat.icon" class="h-6 w-6 text-white" />
            </div>
          </div>
          <div class="mt-4">
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="h-2 rounded-full" :class="stat.progressColor" :style="{ width: stat.progress + '%' }"></div>
            </div>
            <div class="flex justify-between text-xs text-gray-500 mt-1">
              <span>{{ stat.subtitle }}</span>
              <span>{{ stat.progress }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-flex items-center justify-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          <p class="ml-4 text-gray-600">Memuat data dashboard...</p>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Pengajuan Terbaru -->
        <div class="lg:col-span-2">
          <div class="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-800">Pengajuan Surat Terbaru</h3>
              <router-link to="/pengajuan" class="text-emerald-600 hover:text-emerald-800 text-sm font-medium flex items-center">
                Lihat Semua
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </router-link>
            </div>
            
            <div v-if="loadingRecent" class="text-center py-8">
              <div class="inline-flex items-center justify-center">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
                <p class="ml-3 text-gray-600">Memuat pengajuan...</p>
              </div>
            </div>
            
            <div v-else>
              <div class="overflow-x-auto">
                <table class="w-full">
                  <thead>
                    <tr class="text-left text-gray-500 text-sm border-b">
                      <th class="pb-3 font-medium">Jenis Surat</th>
                      <th class="pb-3 font-medium">Tanggal</th>
                      <th class="pb-3 font-medium">Status</th>
                      <th class="pb-3 font-medium">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in recentSubmissions" :key="item._id" class="border-b border-gray-100 hover:bg-gray-50 transition duration-150">
                      <td class="py-4">
                        <div class="flex items-center">
                          <div class="p-2 rounded-lg mr-3" :class="getStatusBackground(item.status_surat)">
                            <component :is="getStatusIcon(item.status_surat)" class="h-5 w-5" :class="getStatusIconColor(item.status_surat)" />
                          </div>
                          <div>
                            <p class="font-medium text-gray-800">{{ item.jenis_surat }}</p>
                            <p class="text-sm text-gray-500">{{ item.keperluan || 'Tidak ada keterangan' }}</p>
                          </div>
                        </div>
                      </td>
                      <td class="py-4">
                        <p class="text-gray-700">{{ formatDate(item.createdAt) }}</p>
                        <p class="text-sm text-gray-500">{{ formatTime(item.createdAt) }}</p>
                      </td>
                      <td class="py-4">
                        <span class="px-3 py-1 rounded-full text-xs font-medium" :class="getStatusClass(item.status_surat)">
                          {{ getStatusText(item.status_surat) }}
                        </span>
                      </td>
                      <td class="py-4">
                        <button 
                          @click="showDetail(item)"
                          class="text-emerald-600 hover:text-emerald-800 font-medium text-sm flex items-center"
                        >
                          Detail
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- Pagination -->
              <div v-if="pagination.total > pagination.perPage" class="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
                <div class="text-sm text-gray-600">
                  Menampilkan {{ pagination.from }} sampai {{ pagination.to }} dari {{ pagination.total }} data
                </div>
                <div class="flex space-x-2">
                  <button 
                    @click="prevPage"
                    :disabled="pagination.currentPage === 1"
                    class="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Sebelumnya
                  </button>
                  <button 
                    @click="nextPage"
                    :disabled="pagination.currentPage === pagination.lastPage"
                    class="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Selanjutnya
                  </button>
                </div>
              </div>
              
              <div v-if="recentSubmissions.length === 0" class="text-center py-8">
                <div class="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p class="text-gray-500">Belum ada pengajuan surat</p>
                <router-link to="/pengajuan">
                  <button class="mt-3 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-200 inline-flex items-center">
                    <svg xmlns="http://www.w3.org2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Ajukan Surat Pertama
                  </button>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Jenis Surat Tersedia -->
          <div class="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-800 mb-4">Jenis Surat Tersedia</h3>
            <div class="space-y-4">
              <div v-for="service in availableServices" :key="service.name" 
                   class="flex items-center p-3 rounded-lg border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50 transition duration-200 group cursor-pointer">
                <div class="p-2 rounded-lg mr-3" :class="service.bgColor">
                  <component :is="service.icon" class="h-5 w-5 text-white" />
                </div>
                <div class="flex-1">
                  <p class="font-medium text-gray-800">{{ service.name }}</p>
                  <p class="text-xs text-gray-500">{{ service.desc }}</p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 group-hover:text-emerald-600 transition duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            <router-link to="/pengajuan">
              <button class="w-full mt-4 px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition duration-200 font-medium">
                Lihat Semua Layanan
              </button>
            </router-link>
          </div>

          <!-- Info Penting -->
          <div class="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
            <h3 class="text-xl font-bold mb-4">Informasi Penting</h3>
            <div class="space-y-4">
              <div class="flex items-start">
                <div class="p-2 bg-white/20 rounded-lg mr-3 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium">Jam Pelayanan</p>
                  <p class="text-sm opacity-90">Senin-Jumat: 08.00-16.00 WIB</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="p-2 bg-white/20 rounded-lg mr-3 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium">Kontak Darurat</p>
                  <p class="text-sm opacity-90">(021) 1234-5678</p>
                </div>
              </div>
              <div class="flex items-start">
                <div class="p-2 bg-white/20 rounded-lg mr-3 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium">Estimasi Proses</p>
                  <p class="text-sm opacity-90">1-3 hari kerja</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Detail -->
      <div v-if="showDetailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div class="p-6">
            <!-- Modal Header -->
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-800">Detail Pengajuan</h3>
              <button @click="showDetailModal = false" class="text-gray-400 hover:text-gray-600">
                <XMarkIcon class="h-6 w-6" />
              </button>
            </div>
            
            <!-- Detail Content -->
            <div v-if="selectedSubmission" class="space-y-6">
              <!-- Loading User Data -->
              <div v-if="loadingUserData" class="text-center py-8">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
                <p class="mt-2 text-gray-600">Memuat data warga...</p>
              </div>
              
              <!-- User Info -->
              <div v-else class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center">
                  <div class="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-xl">
                    {{ getInitial(selectedSubmission.user_id?.name) }}
                  </div>
                  <div class="ml-4">
                    <h4 class="text-lg font-bold text-gray-800">{{ selectedSubmission.user_id?.name || 'N/A' }}</h4>
                    <p class="text-sm text-gray-600">NIK: {{ selectedSubmission.user_id?.nik || 'N/A' }}</p>
                    <div class="flex items-center mt-1 text-sm text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {{ selectedSubmission.user_id?.alamat || 'Alamat tidak tersedia' }}
                    </div>
                    <div class="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-600">
                      <div>
                        <span class="font-medium">Tempat/Tgl Lahir:</span> 
                        {{ selectedSubmission.user_id?.tmpt_lahir || 'N/A' }}, {{ formatDate(selectedSubmission.user_id?.tgl_lahir) }}
                      </div>
                      <div>
                        <span class="font-medium">Jenis Kelamin:</span> 
                        {{ selectedSubmission.user_id?.jns_kelamin || 'N/A' }}
                      </div>
                      <div>
                        <span class="font-medium">Agama:</span> 
                        {{ selectedSubmission.user_id?.agama || 'N/A' }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Submission Details -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Jenis Surat</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div class="flex items-center">
                      <div class="p-2 rounded-lg mr-3" :class="getTypeBackground(selectedSubmission.jenis_surat)">
                        <component :is="getTypeIcon(selectedSubmission.jenis_surat)" class="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p class="font-medium text-gray-800">{{ selectedSubmission.jenis_surat }}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Pengajuan</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p class="font-medium text-gray-800">{{ formatDate(selectedSubmission.createdAt) }}</p>
                    <p class="text-sm text-gray-500">{{ formatTime(selectedSubmission.createdAt) }}</p>
                  </div>
                </div>
                
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-1">Alasan Pengajuan</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p class="text-gray-800">{{ selectedSubmission.keperluan || 'Tidak ada keterangan tambahan' }}</p>
                  </div>
                </div>

                <div class="md:col-span-2" v-if="selectedSubmission.dokumen && selectedSubmission.dokumen.length > 0">
                  <label class="block text-sm font-medium text-gray-700 mb-1">Dokumen Lampiran</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div class="space-y-2">
                      <div v-for="(doc, index) in selectedSubmission.dokumen" :key="index" class="flex items-center justify-between p-2 bg-white rounded border">
                        <div class="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span class="text-sm text-gray-700">{{ doc.nama_dokumen || `Dokumen ${index + 1}` }}</span>
                        </div>
                        <a 
                          :href="doc.url" 
                          target="_blank"
                          class="text-emerald-600 hover:text-emerald-800 text-sm font-medium"
                        >
                          Lihat
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Actions -->
              <div class="pt-4 border-t border-gray-200 flex justify-end space-x-3">
                <button 
                  @click="showDetailModal = false"
                  class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Tutup
                </button>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '../../components/DefaultLayout.vue'
import api from '../../axios'
import { ref, onMounted } from 'vue'
import { 
  DocumentTextIcon, 
  CheckCircleIcon, 
  ClockIcon, 
  XCircleIcon,
  UserGroupIcon,
  HomeIcon,
  BuildingOfficeIcon,
  BriefcaseIcon,
  PrinterIcon,
  ArchiveBoxIcon,
  BellIcon,
  CogIcon,
  DocumentDuplicateIcon,
  ChartBarIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

// Data pengguna
const userName = ref('')
const loading = ref(false)
const loadingRecent = ref(false)
const loadingUserData = ref(false)
const showDetailModal = ref(false)
const selectedSubmission = ref(null)
const processing = ref(false)

// Pagination
const pagination = ref({
  currentPage: 1,
  perPage: 10,
  total: 0,
  lastPage: 1,
  from: 0,
  to: 0
})

// Statistik Dashboard
const stats = ref([
  {
    title: 'Total Pengajuan',
    value: '0',
    description: 'Surat yang diajukan',
    icon: DocumentTextIcon,
    bgColor: 'bg-blue-500',
    textColor: 'text-blue-600',
    progressColor: 'bg-blue-500',
    progress: 0,
    subtitle: 'Dari target bulanan'
  },
  {
    title: 'Selesai',
    value: '0',
    description: 'Surat telah selesai',
    icon: CheckCircleIcon,
    bgColor: 'bg-emerald-500',
    textColor: 'text-emerald-600',
    progressColor: 'bg-emerald-500',
    progress: 0,
    subtitle: 'Tingkat keberhasilan'
  },
  {
    title: 'Pending',
    value: '0',
    description: 'Sedang diproses',
    icon: ClockIcon,
    bgColor: 'bg-amber-500',
    textColor: 'text-amber-600',
    progressColor: 'bg-amber-500',
    progress: 0,
    subtitle: 'Estimasi waktu'
  },
  {
    title: 'Ditolak',
    value: '0',
    description: 'Perlu perbaikan',
    icon: XCircleIcon,
    bgColor: 'bg-red-500',
    textColor: 'text-red-600',
    progressColor: 'bg-red-500',
    progress: 0,
    subtitle: 'Perlu tindakan'
  }
])

// Pengajuan Terbaru
const recentSubmissions = ref([])

// Layanan Tersedia
const availableServices = ref([
  {
    name: 'Surat Keterangan Domisili',
    desc: 'Untuk kepentingan administrasi',
    icon: HomeIcon,
    bgColor: 'bg-emerald-500'
  },
  {
    name: 'Surat Keterangan Tidak Mampu',
    desc: 'Bantuan sosial dan beasiswa',
    icon: UserGroupIcon,
    bgColor: 'bg-blue-500'
  },
  {
    name: 'Surat Keterangan Penghasilan Orang Tua',
    desc: 'Legalitas surat penghasilan',
    icon: BriefcaseIcon,
    bgColor: 'bg-purple-500'
  },
  {
    name: 'Surat Keterangan Berkelakuan Baik',
    desc: 'Legalitas keperluan baik',
    icon: DocumentDuplicateIcon,
    bgColor: 'bg-pink-500'
  }
])

// Fetch dashboard count data
const fetchDashboardCount = async () => {
  try {
    loading.value = true
    const response = await api.get('/countDashboardWarga')
    
    if (response.data.message === 'success') {
      const data = response.data.data
      
      // Update stats dengan data dari API
      stats.value[0].value = data.jmlh_pengajuan.toString()
      stats.value[0].progress = Math.min((data.jmlh_pengajuan / 20) * 100, 100) // Contoh target 20
      
      stats.value[1].value = data.suratAcc.toString()
      stats.value[1].progress = data.jmlh_pengajuan > 0 
        ? Math.round((data.suratAcc / data.jmlh_pengajuan) * 100) 
        : 0
      
      stats.value[2].value = data.surat_masuk.toString()
      stats.value[2].progress = data.jmlh_pengajuan > 0 
        ? Math.round((data.surat_masuk / data.jmlh_pengajuan) * 100) 
        : 0
      
      stats.value[3].value = data.tolakSurat.toString()
      stats.value[3].progress = data.jmlh_pengajuan > 0 
        ? Math.round((data.tolakSurat / data.jmlh_pengajuan) * 100) 
        : 0
    }
  } catch (error) {
    console.error('Error fetching dashboard count:', error)
    // Fallback to static data
    stats.value = [
      {
        title: 'Total Pengajuan',
        value: '12',
        description: 'Surat yang diajukan',
        icon: DocumentTextIcon,
        bgColor: 'bg-blue-500',
        textColor: 'text-blue-600',
        progressColor: 'bg-blue-500',
        progress: 70,
        subtitle: 'Dari target bulanan'
      },
      {
        title: 'Selesai',
        value: '8',
        description: 'Surat telah selesai',
        icon: CheckCircleIcon,
        bgColor: 'bg-emerald-500',
        textColor: 'text-emerald-600',
        progressColor: 'bg-emerald-500',
        progress: 85,
        subtitle: 'Tingkat keberhasilan'
      },
      {
        title: 'Pending',
        value: '5',
        description: 'Sedang diproses',
        icon: ClockIcon,
        bgColor: 'bg-amber-500',
        textColor: 'text-amber-600',
        progressColor: 'bg-amber-500',
        progress: 40,
        subtitle: 'Estimasi waktu'
      },
      {
        title: 'Ditolak',
        value: '1',
        description: 'Perlu perbaikan',
        icon: XCircleIcon,
        bgColor: 'bg-red-500',
        textColor: 'text-red-600',
        progressColor: 'bg-red-500',
        progress: 10,
        subtitle: 'Perlu tindakan'
      }
    ]
  } finally {
    loading.value = false
  }
}

// Fetch recent submissions with pagination
const fetchRecentSubmissions = async (page = 1) => {
  try {
    loadingRecent.value = true
    const response = await api.get('/warga/surat/recent', {
      params: {
        page,
        limit: pagination.value.perPage
      }
    })
    
    if (response.data.message === 'success') {
      recentSubmissions.value = response.data.data.data
      
      // Update pagination info
      pagination.value = {
        currentPage: response.data.data.currentPage || page,
        perPage: response.data.data.perPage || pagination.value.perPage,
        total: response.data.data.total || 0,
        lastPage: response.data.data.lastPage || 1,
        from: response.data.data.from || ((page - 1) * pagination.value.perPage) + 1,
        to: response.data.data.to || Math.min(page * pagination.value.perPage, response.data.data.total || 0)
      }
    }
  } catch (error) {
    console.error('Error fetching recent submissions:', error)
    // Fallback to static data
    recentSubmissions.value = [
      {
        _id: 1,
        jenis_surat: 'Surat Keterangan Domisili',
        keperluan: 'Permohonan domisili usaha',
        createdAt: new Date().toISOString(),
        status_surat: 'selesai'
      },
      {
        _id: 2,
        jenis_surat: 'Surat Keterangan Tidak Mampu',
        keperluan: 'Untuk beasiswa sekolah',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        status_surat: 'pending'
      }
    ]
  } finally {
    loadingRecent.value = false
  }
}

// Fetch user data for selected submission
const fetchUserData = async (userId) => {
  try {
    loadingUserData.value = true
    const response = await api.get(`/profil/${userId}`)
    
    if (response.data.message === 'success') {
      return response.data.data
    }
    return null
  } catch (error) {
    console.error('Error fetching user data:', error)
    return null
  } finally {
    loadingUserData.value = false
  }
}

// Show detail modal
const showDetail = async (submission) => {
  console.log('Submission data:', submission)
  console.log('user_id type:', typeof submission.user_id)
  console.log('user_id value:', submission.user_id)
  
  selectedSubmission.value = { ...submission }
  showDetailModal.value = true
  
  // Debug: cek struktur data setelah copy
  console.log('Selected submission after copy:', selectedSubmission.value)
  
  // Check if user_id exists and is populated
  if (!selectedSubmission.value.user_id) {
    console.log('user_id is null or undefined')
    // Try to get current user from localStorage
    const currentUser = JSON.parse(localStorage.getItem('user'))
    console.log('Current user from localStorage:', currentUser)
    
    if (currentUser) {
      selectedSubmission.value.user_id = {
        name: currentUser.name || 'Nama tidak tersedia',
        nik: currentUser.nik || 'NIK tidak tersedia',
        alamat: currentUser.alamat || 'Alamat tidak tersedia',
        tmpt_lahir: currentUser.tmpt_lahir || 'Tempat lahir tidak tersedia',
        tgl_lahir: currentUser.tgl_lahir || 'Tanggal lahir tidak tersedia',
        jns_kelamin: currentUser.jns_kelamin || 'Jenis kelamin tidak tersedia',
        agama: currentUser.agama || 'Agama tidak tersedia'
      }
    }
  } else if (typeof selectedSubmission.value.user_id === 'string') {
    console.log('user_id is a string (ObjectId), fetching user data...')
    const userData = await fetchUserData(selectedSubmission.value.user_id)
    if (userData) {
      console.log('Fetched user data:', userData)
      selectedSubmission.value.user_id = userData
    } else {
      console.log('Failed to fetch user data, using fallback')
      // Fallback to current user
      const currentUser = JSON.parse(localStorage.getItem('user'))
      if (currentUser) {
        selectedSubmission.value.user_id = {
          name: currentUser.name || 'Nama tidak tersedia',
          nik: currentUser.nik || 'NIK tidak tersedia',
          alamat: currentUser.alamat || 'Alamat tidak tersedia',
          tmpt_lahir: currentUser.tmpt_lahir || 'Tempat lahir tidak tersedia',
          tgl_lahir: currentUser.tgl_lahir || 'Tanggal lahir tidak tersedia',
          jns_kelamin: currentUser.jns_kelamin || 'Jenis kelamin tidak tersedia',
          agama: currentUser.agama || 'Agama tidak tersedia'
        }
      }
    }
  } else if (selectedSubmission.value.user_id && typeof selectedSubmission.value.user_id === 'object') {
    console.log('user_id is an object:', selectedSubmission.value.user_id)
    // Check if it has minimal data
    if (!selectedSubmission.value.user_id.name) {
      console.log('user_id object exists but missing name property')
    }
  }
}


// Pagination functions
const nextPage = () => {
  if (pagination.value.currentPage < pagination.value.lastPage) {
    pagination.value.currentPage++
    fetchRecentSubmissions(pagination.value.currentPage)
  }
}

const prevPage = () => {
  if (pagination.value.currentPage > 1) {
    pagination.value.currentPage--
    fetchRecentSubmissions(pagination.value.currentPage)
  }
}

// Helper functions
const getStatusClass = (status) => {
  switch (status) {
    case 'selesai':
      return 'bg-emerald-100 text-emerald-800'
    case 'pending':
      return 'bg-amber-100 text-amber-800'
    case 'ditolak':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'selesai':
      return 'Selesai'
    case 'pending':
      return 'Dalam Proses'
    case 'ditolak':
      return 'Ditolak'
    default:
      return status
  }
}

const getStatusBackground = (status) => {
  switch (status) {
    case 'selesai':
      return 'bg-emerald-100'
    case 'pending':
      return 'bg-amber-100'
    case 'ditolak':
      return 'bg-red-100'
    default:
      return 'bg-gray-100'
  }
}

const getStatusIcon = (status) => {
  switch (status) {
    case 'selesai':
      return CheckCircleIcon
    case 'pending':
      return ClockIcon
    case 'ditolak':
      return XCircleIcon
    default:
      return DocumentTextIcon
  }
}

const getStatusIconColor = (status) => {
  switch (status) {
    case 'selesai':
      return 'text-emerald-600'
    case 'pending':
      return 'text-amber-600'
    case 'ditolak':
      return 'text-red-600'
    default:
      return 'text-gray-600'
  }
}

const getTypeBackground = (type) => {
  if (type.includes('Domisili')) return 'bg-emerald-500'
  if (type.includes('Tidak Mampu')) return 'bg-blue-500'
  if (type.includes('Usaha')) return 'bg-purple-500'
  return 'bg-gray-500'
}

const getTypeIcon = (type) => {
  if (type.includes('Domisili')) return HomeIcon
  if (type.includes('Tidak Mampu')) return UserGroupIcon
  if (type.includes('Usaha')) return BriefcaseIcon
  return DocumentTextIcon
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
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  }) + ' WIB'
}

const getInitial = (name) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}

// Ambil nama pengguna dari localStorage saat komponen dimuat
onMounted(() => {
  const userData = JSON.parse(localStorage.getItem('user'))
  if (userData && userData.name) {
    userName.value = userData.name
  }
  
  // Fetch data
  fetchDashboardCount()
  fetchRecentSubmissions()
})
</script>

<style scoped>
/* Animasi tambahan */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}
.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}
</style>