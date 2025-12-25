<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Header Dashboard Admin -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Dashboard Admin</h1>
            <p class="text-gray-600 mt-2">Sistem Pengajuan Surat Desa - Panel Administrator</p>
          </div>
          
          <!-- Refresh Button -->
          <button 
            @click="fetchDashboardData"
            class="mt-4 md:mt-0 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-200 flex items-center"
            :disabled="loading"
          >
            <svg 
              v-if="loading" 
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <svg 
              v-else 
              class="h-5 w-5 mr-2" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Data
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
        <p class="mt-4 text-gray-600">Memuat data dashboard...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
        <div class="flex items-center">
          <svg class="h-6 w-6 text-red-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 class="text-lg font-medium text-red-800">Gagal memuat data</h3>
            <p class="text-red-600 mt-1">{{ error }}</p>
            <button 
              @click="fetchDashboardData"
              class="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 text-sm"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div v-else>
        <!-- Statistik Admin -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div
            v-for="stat in adminStats"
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

        <!-- Main Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Pengajuan Menunggu Verifikasi -->
          <div class="lg:col-span-2">
            <div class="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
              <div class="flex justify-between items-center mb-6">
                <h3 class="text-xl font-bold text-gray-800">Pengajuan Menunggu Verifikasi</h3>
                <span class="text-sm text-gray-500">{{ pendingVerification.length }} pengajuan</span>
              </div>
              
              <!-- Loading untuk tabel -->
              <div v-if="loadingSurat" class="text-center py-8">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-600"></div>
                <p class="mt-2 text-gray-600">Memuat data pengajuan...</p>
              </div>
              
              <div v-else>
                <div class="overflow-x-auto">
                  <table class="w-full">
                    <thead>
                      <tr class="text-left text-gray-500 text-sm border-b">
                        <th class="pb-3 font-medium">Warga</th>
                        <th class="pb-3 font-medium">Jenis Surat</th>
                        <th class="pb-3 font-medium">Tanggal</th>
                        <th class="pb-3 font-medium">Status</th>
                        <th class="pb-3 font-medium">Aksi</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                      <tr 
                        v-for="item in currentPageData" 
                        :key="item._id" 
                        class="hover:bg-gray-50 transition duration-150 group"
                      >
                        <td class="py-4 px-4">
                          <div class="flex items-center">
                            <div class="relative">
                              <div class="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                                {{ getInitial(item.user_id?.name || '') }}
                              </div>
                              <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                            </div>
                            <div class="ml-3">
                              <p class="font-semibold text-gray-800">{{ item.user_id?.name || 'N/A' }}</p>
                              <div class="flex items-center text-xs text-gray-500 mt-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                </svg>
                                NIK: {{ item.user_id?.nik || 'N/A' }}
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
                              <p class="font-medium text-gray-800">{{ item.jenis_surat }}</p>
                            </div>
                          </div>
                        </td>
                        <td class="py-4 px-4">
                          <div>
                            <p class="text-gray-700 font-medium">{{ formatDate(item.createdAt) }}</p>
                            <p class="text-xs text-gray-500">{{ formatTime(item.createdAt) }}</p>
                            <div class="flex items-center text-xs text-gray-400 mt-1">
                              <ClockIcon class="h-3 w-3 mr-1" />
                              {{ getDuration(item.createdAt) }}
                            </div>
                          </div>
                        </td>
                        <td class="py-4 px-4">
                          <div class="flex flex-col space-y-1">
                            <span class="px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 w-fit">
                              {{ getStatusText(item.status_surat) }}
                            </span>
                          </div>
                        </td>
                        <td class="py-4 px-4">
                          <div class="flex justify-center space-x-2">
                            <button 
                              @click="goToDetail()"
                              class="p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                              title="Detail"
                            >
                              <EyeIcon class="h-5 w-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <!-- Pagination -->
                <div v-if="totalPages > 1" class="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                  <div class="text-sm text-gray-500">
                    Menampilkan {{ startIndex + 1 }}-{{ endIndex }} dari {{ pendingVerification.length }} pengajuan
                  </div>
                  <div class="flex space-x-2">
                    <button
                      @click="prevPage"
                      :disabled="currentPage === 1"
                      class="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Sebelumnya
                    </button>
                    <div class="flex space-x-1">
                      <button
                        v-for="page in visiblePages"
                        :key="page"
                        @click="goToPage(page)"
                        :class="[
                          'px-3 py-1 text-sm rounded-lg',
                          currentPage === page 
                            ? 'bg-emerald-600 text-white' 
                            : 'border border-gray-300 hover:bg-gray-50'
                        ]"
                      >
                        {{ page }}
                      </button>
                      <span v-if="showEllipsis" class="px-2 py-1 text-gray-500">...</span>
                    </div>
                    <button
                      @click="nextPage"
                      :disabled="currentPage === totalPages"
                      class="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Selanjutnya
                    </button>
                  </div>
                </div>
                
                <div v-if="pendingVerification.length === 0" class="text-center py-8">
                  <div class="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p class="text-gray-500">Tidak ada pengajuan yang menunggu verifikasi</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Statistik Pengguna -->
          <div class="space-y-6">
            <!-- Statistik Warga -->
            <div class="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
              <h3 class="text-xl font-bold text-gray-800 mb-4">Statistik Warga</h3>
              <div class="space-y-4">
                <div class="flex justify-between items-center">
                  <div class="flex items-center">
                    <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <UserGroupIcon class="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p class="font-medium text-gray-800">Total Warga Terdaftar</p>
                      <p class="text-sm text-gray-500">Pengguna aktif</p>
                    </div>
                  </div>
                  <span class="text-2xl font-bold text-blue-600">{{ dashboardData?.jmlh_user || 0 }}</span>
                </div>
                
                <div class="space-y-3">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600">Pengajuan pending</span>
                    <span class="font-medium text-amber-600">{{ dashboardData?.surat_masuk || 0 }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600">Pengajuan selesai</span>
                    <span class="font-medium text-emerald-600">{{ dashboardData?.suratAcc || 0 }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600">Pengajuan ditolak</span>
                    <span class="font-medium text-red-600">{{ dashboardData?.tolakSurat || 0 }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Aktivitas Terbaru -->
            <div class="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
              <div class="flex justify-between items-center mb-4">
                <h3 class="text-xl font-bold text-gray-800">Aktivitas Terbaru</h3>
                <button 
                  @click="fetchRecentActivities"
                  class="text-sm text-emerald-600 hover:text-emerald-700"
                  :disabled="loadingActivities"
                >
                  Refresh
                </button>
              </div>
              <div class="space-y-4">
                <div v-if="loadingActivities" class="text-center py-4">
                  <div class="inline-block animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-emerald-600"></div>
                </div>
                <div v-else-if="recentActivities.length === 0" class="text-center py-4">
                  <p class="text-gray-500">Tidak ada aktivitas terbaru</p>
                </div>
                <div v-else v-for="activity in recentActivities" :key="activity._id" class="flex items-start">
                  <div class="p-2 rounded-lg mr-3" :class="getActivityColor(activity.type)">
                    <component :is="getActivityIcon(activity.type)" class="h-4 w-4 text-white" />
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-gray-800">{{ activity.message }}</p>
                    <p class="text-xs text-gray-500 mt-1">{{ formatActivityTime(activity.createdAt) }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Grafik dan Laporan -->
        <div class="grid grid-cols-1 lg:grid-cols-1 gap-12 mt-8">
          <!-- Grafik Pengajuan Bulanan -->
          <div class="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-800">Trend Pengajuan Bulanan</h3>
              <select 
                v-model="selectedMonth" 
                @change="fetchMonthlyStats"
                class="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                :disabled="loadingMonthly"
              >
                <option v-for="month in months" :key="month.value" :value="month.value">
                  {{ month.label }}
                </option>
              </select>
            </div>
            
            <div v-if="loadingMonthly" class="h-64 flex items-center justify-center">
              <div class="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-600"></div>
            </div>
            
            <div v-else class="h-64 flex items-end space-x-4 justify-between">
              <div v-for="stat in monthlyStats" :key="stat.week" class="flex flex-col items-center flex-1">
                <div class="text-xs text-gray-500 mb-2">{{ stat.week }}</div>
                <div class="relative w-full">
                  <div 
                    class="w-8 mx-auto bg-gradient-to-t from-emerald-500 to-green-400 rounded-t-lg transition-all duration-300 hover:opacity-80"
                    :style="{ height: stat.count * 2 + 'px' }"
                  ></div>
                  <div class="text-xs text-center mt-2 font-medium">{{ stat.count }}</div>
                </div>
              </div>
            </div>
            
            <div class="mt-6 pt-4 border-t border-gray-200">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Total pengajuan bulan ini:</span>
                <span class="font-bold text-emerald-600">{{ totalThisMonth }} surat</span>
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
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../axios'
import { 
  DocumentTextIcon, 
  CheckCircleIcon, 
  ClockIcon, 
  XCircleIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  BriefcaseIcon,
  PrinterIcon,
  ArchiveBoxIcon,
  BellIcon,
  CogIcon,
  DocumentDuplicateIcon,
  ChartBarIcon,
  UserPlusIcon,
  ShieldCheckIcon,
  ChartPieIcon,
  UsersIcon,
  EyeIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()

// Data reactive
const loading = ref(true)
const loadingSurat = ref(false)
const loadingActivities = ref(false)
const loadingMonthly = ref(false)
const error = ref(null)
const selectedMonth = ref(new Date().getMonth() + 1)

// Data states
const dashboardData = ref(null)
const suratData = ref([]) // Data dari endpoint getSurat
const recentActivities = ref([])
const monthlyStats = ref([])

// Pagination states
const currentPage = ref(1)
const itemsPerPage = 5

// Filter surat yang statusnya pending
const pendingVerification = computed(() => {
  if (!suratData.value || !Array.isArray(suratData.value)) return []
  return suratData.value.filter(item => item.status_surat === 'pending')
})

// Pagination computed properties
const totalPages = computed(() => {
  return Math.ceil(pendingVerification.value.length / itemsPerPage)
})

const startIndex = computed(() => {
  return (currentPage.value - 1) * itemsPerPage
})

const endIndex = computed(() => {
  return Math.min(currentPage.value * itemsPerPage, pendingVerification.value.length)
})

const currentPageData = computed(() => {
  return pendingVerification.value.slice(startIndex.value, endIndex.value)
})

const visiblePages = computed(() => {
  const maxVisible = 5
  const pages = []
  let start = Math.max(1, currentPage.value - 2)
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  // Adjust start if we're near the end
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const showEllipsis = computed(() => {
  return totalPages.value > visiblePages.value.length && 
         visiblePages.value[visiblePages.value.length - 1] < totalPages.value
})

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
  currentPage.value = page
}

// Navigation method
const goToDetail = () => {
  router.push(`/proses/surat`)
}

// Utility functions
const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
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
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now - date
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffHours < 24) {
    return `${diffHours} jam lalu`
  } else {
    return `${diffDays} hari lalu`
  }
}

const formatActivityTime = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) {
    return `${diffMins} menit yang lalu`
  } else if (diffHours < 24) {
    return `${diffHours} jam yang lalu`
  } else if (diffDays < 7) {
    return `${diffDays} hari yang lalu`
  } else {
    return formatDate(dateString)
  }
}

const getInitial = (name) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}

const getTypeBackground = (jenisSurat) => {
  const backgrounds = {
    'Keterangan': 'bg-blue-500',
    'Domisili': 'bg-green-500',
    'Tidak Mampu': 'bg-amber-500',
    'Usaha': 'bg-purple-500',
    'default': 'bg-gray-500'
  }
  
  for (const [key, value] of Object.entries(backgrounds)) {
    if (jenisSurat?.includes(key)) {
      return value
    }
  }
  return backgrounds.default
}

const getTypeIcon = (jenisSurat) => {
  const icons = {
    'Keterangan': DocumentTextIcon,
    'Domisili': BuildingOfficeIcon,
    'Tidak Mampu': BriefcaseIcon,
    'Usaha': PrinterIcon,
    'default': DocumentDuplicateIcon
  }
  
  for (const [key, value] of Object.entries(icons)) {
    if (jenisSurat?.includes(key)) {
      return value
    }
  }
  return icons.default
}

const getStatusText = (status) => {
  const statusMap = {
    'pending': 'Menunggu Verifikasi',
    'selesai': 'Selesai',
    'ditolak': 'Ditolak'
  }
  return statusMap[status] || status
}

const getActivityColor = (type) => {
  const colors = {
    'pengajuan': 'bg-blue-500',
    'verifikasi': 'bg-emerald-500',
    'tolak': 'bg-red-500',
    'user': 'bg-purple-500',
    'default': 'bg-gray-500'
  }
  return colors[type] || colors.default
}

const getActivityIcon = (type) => {
  const icons = {
    'pengajuan': DocumentTextIcon,
    'verifikasi': CheckCircleIcon,
    'tolak': XCircleIcon,
    'user': UserPlusIcon,
    'default': BellIcon
  }
  return icons[type] || icons.default
}

// Compute admin stats dari dashboard data
const adminStats = computed(() => [
  {
    title: 'Total Pengajuan',
    value: (dashboardData.value?.surat_masuk || 0) + 
           (dashboardData.value?.suratAcc || 0) + 
           (dashboardData.value?.tolakSurat || 0),
    description: 'Semua waktu',
    icon: DocumentTextIcon,
    bgColor: 'bg-blue-500',
    textColor: 'text-blue-600',
    progressColor: 'bg-blue-500',
    progress: 85,
    subtitle: 'Bulan ini'
  },
  {
    title: 'Pending Verifikasi',
    value: dashboardData.value?.surat_masuk || 0,
    description: 'Perlu tindakan',
    icon: ClockIcon,
    bgColor: 'bg-amber-500',
    textColor: 'text-amber-600',
    progressColor: 'bg-amber-500',
    progress: Math.min(((dashboardData.value?.surat_masuk || 0) / 50) * 100, 100),
    subtitle: 'Penyelesaian'
  },
  {
    title: 'Warga Terdaftar',
    value: dashboardData.value?.jmlh_user || 0,
    description: 'Pengguna aktif',
    icon: UsersIcon,
    bgColor: 'bg-emerald-500',
    textColor: 'text-emerald-600',
    progressColor: 'bg-emerald-500',
    progress: Math.min(((dashboardData.value?.jmlh_user || 0) / 500) * 100, 100),
    subtitle: 'Keterlibatan'
  },
  {
    title: 'Pengajuan Disetujui',
    value: dashboardData.value?.suratAcc || 0,
    description: 'Surat selesai',
    icon: ChartPieIcon,
    bgColor: 'bg-purple-500',
    textColor: 'text-purple-600',
    progressColor: 'bg-purple-500',
    progress: dashboardData.value?.suratAcc ? 
      Math.min((dashboardData.value.suratAcc / 100) * 100, 100) : 0,
    subtitle: 'Efisiensi'
  }
])

// Monthly options
const months = computed(() => {
  const currentMonth = new Date().getMonth()
  const months = []
  for (let i = 0; i < 5; i++) {
    const month = new Date()
    month.setMonth(currentMonth - i)
    months.push({
      value: month.getMonth() + 1,
      label: month.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    })
  }
  return months.reverse()
})

const totalThisMonth = computed(() => {
  return monthlyStats.value.reduce((sum, stat) => sum + stat.count, 0)
})

// API Functions
const fetchDashboardData = async () => {
  try {
    loading.value = true
    error.value = null
    
    // Fetch semua data sekaligus
    await Promise.all([
      fetchCountDashboard(),
      fetchSuratData(),
      fetchRecentActivities(),
      fetchMonthlyStats(),
    ])
    
  } catch (err) {
    console.error('Error fetching dashboard data:', err)
    error.value = err.response?.data?.message || 'Gagal memuat data dashboard'
  } finally {
    loading.value = false
  }
}

const fetchCountDashboard = async () => {
  try {
    const response = await api.get('/countDashboard')
    dashboardData.value = response.data.data
  } catch (err) {
    console.error('Error fetching dashboard count:', err)
    throw err
  }
}

const fetchSuratData = async () => {
  try {
    loadingSurat.value = true
    const response = await api.get('/getSurat')
    
    // Backend mengembalikan: { message: 'success', data: [...] }
    if (response.data.message === 'success') {
      suratData.value = response.data.data
    } else {
      throw new Error(response.data.message || 'Gagal mengambil data surat')
    }
  } catch (err) {
    console.error('Error fetching surat data:', err)
    error.value = err.response?.data?.message || 'Gagal memuat data pengajuan'
    // Set empty array as fallback
    suratData.value = []
  } finally {
    loadingSurat.value = false
  }
}

const fetchRecentActivities = async () => {
  try {
    loadingActivities.value = true
    const response = await api.get('/activity/dashboard')
    recentActivities.value = response.data.data || []
  } catch (err) {
    console.error('Error fetching recent activities:', err)
    // Fallback ke data statis jika endpoint tidak ada
    recentActivities.value = [
      {
        _id: '1',
        message: 'Surat Keterangan Domisili disetujui',
        type: 'verifikasi',
        createdAt: new Date(Date.now() - 600000) // 10 menit lalu
      },
      {
        _id: '2',
        message: 'Warga baru terdaftar',
        type: 'user',
        createdAt: new Date(Date.now() - 3600000) // 1 jam lalu
      }
    ]
  } finally {
    loadingActivities.value = false
  }
}

const fetchMonthlyStats = async () => {
  try {
    loadingMonthly.value = true
    const response = await api.get('/statistik/bulanan', {
      params: { month: selectedMonth.value }
    })
    monthlyStats.value = response.data.data || []
  } catch (err) {
    console.error('Error fetching monthly stats:', err)
    // Fallback data
    monthlyStats.value = [
      { week: 1, count: 12 },
      { week: 2, count: 18 },
      { week: 3, count: 22 },
      { week: 4, count: 15 }
    ]
  } finally {
    loadingMonthly.value = false
  }
}

// Lifecycle
onMounted(() => {
  fetchDashboardData()
})
</script>

<style scoped>
/* Animations */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}
</style>