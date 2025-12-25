<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Proses Verifikasi Surat</h1>
            <p class="text-gray-600 mt-2">Verifikasi dan tindak lanjuti pengajuan surat warga</p>
          </div>
          
        </div>
      </div>

      <!-- Statistik Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-blue-100 text-sm font-medium">Total Menunggu</p>
              <p class="text-2xl font-bold mt-1">{{ pendingVerification.length }}</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <ClockIcon class="h-6 w-6" />
            </div>
          </div>
          <div class="mt-4 text-sm text-blue-100">Pengajuan belum diproses</div>
        </div>

        <div class="bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-emerald-100 text-sm font-medium">Disetujui Hari Ini</p>
              <p class="text-2xl font-bold mt-1">{{ approvedToday }}</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <CheckCircleIcon class="h-6 w-6" />
            </div>
          </div>
          <div class="mt-4 text-sm text-emerald-100">+2 dari kemarin</div>
        </div>

        <div class="bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-amber-100 text-sm font-medium">Rata-rata Waktu</p>
              <p class="text-2xl font-bold mt-1">1.8</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="mt-4 text-sm text-amber-100">Hari proses</div>
        </div>

        <div class="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-lg p-5 text-white">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-red-100 text-sm font-medium">Ditolak Bulan Ini</p>
              <p class="text-2xl font-bold mt-1">3</p>
            </div>
            <div class="p-3 bg-white/20 rounded-full">
              <XCircleIcon class="h-6 w-6" />
            </div>
          </div>
          <div class="mt-4 text-sm text-red-100">3% dari total</div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <!-- Pengajuan Menunggu Verifikasi -->
        <div class="lg:col-span-2">
          <div class="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
              <div class="flex items-center mb-4 sm:mb-0">
                <h3 class="text-xl font-bold text-gray-800">Pengajuan Menunggu Verifikasi</h3>
                <span class="ml-3 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                  {{ pendingVerification.length }} PENDING
                </span>
              </div>
              
              <!-- Filter Options -->
              <div class="flex space-x-3">
                <select 
                  v-model="selectedFilter"
                  class="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="all">Semua Jenis</option>
                  <option value="domisili">Domisili</option>
                  <option value="tidak_mampu">Tidak Mampu</option>
                  <option value="usaha">Usaha</option>
                </select>
                
                <select 
                  v-model="sortBy"
                  class="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="newest">Terbaru</option>
                  <option value="oldest">Terlama</option>
                  <option value="priority">Prioritas</option>
                </select>
              </div>
            </div>
            
            <!-- Table Container -->
            <div class="border border-gray-200 rounded-xl overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full">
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
                      v-for="item in filteredVerifications" 
                      :key="item.id" 
                      class="hover:bg-gray-50 transition duration-150 group"
                    >
                      <td class="py-4 px-4">
                        <div class="flex items-center">
                          <div class="relative">
                            <div class="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                              {{ item.user.charAt(0) }}
                            </div>
                            <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                          </div>
                          <div class="ml-3">
                            <p class="font-semibold text-gray-800">{{ item.user }}</p>
                            <div class="flex items-center text-xs text-gray-500 mt-0.5">
                              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              RT {{ item.rt }}/RW {{ item.rw }}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div class="flex items-center">
                          <div class="p-2 rounded-lg mr-3" :class="item.typeBg">
                            <component :is="item.typeIcon" class="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p class="font-medium text-gray-800">{{ item.type }}</p>
                            <p class="text-xs text-gray-500 truncate max-w-[180px]">{{ item.desc }}</p>
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div>
                          <p class="text-gray-700 font-medium">{{ item.date }}</p>
                          <p class="text-xs text-gray-500">{{ item.time }}</p>
                          <div class="flex items-center text-xs text-gray-400 mt-1">
                            <ClockIcon class="h-3 w-3 mr-1" />
                            {{ item.duration }}
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div class="flex flex-col space-y-1">
                          <span class="px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 w-fit">
                            {{ item.status }}
                          </span>
                          <span v-if="item.priority === 'high'" class="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs w-fit">
                            Prioritas Tinggi
                          </span>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div class="flex justify-center space-x-2">
                          <button 
                            @click="openDetailModal(item)"
                            class="p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                            title="Detail"
                          >
                            <EyeIcon class="h-5 w-5" />
                          </button>
                          <button 
                            @click="approveSubmission(item.id)"
                            class="p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition duration-200"
                            title="Setujui"
                          >
                            <CheckCircleIcon class="h-5 w-5" />
                          </button>
                          <button 
                            @click="openRejectModal(item)"
                            class="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition duration-200"
                            title="Tolak"
                          >
                            <XCircleIcon class="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- Empty State -->
              <div v-if="filteredVerifications.length === 0" class="text-center py-12">
                <div class="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 class="text-lg font-semibold text-gray-700 mb-2">Semua pengajuan telah diproses!</h4>
                <p class="text-gray-500 max-w-md mx-auto mb-6">
                  Tidak ada pengajuan surat yang menunggu verifikasi saat ini. Semua permohonan telah ditindaklanjuti.
                </p>
                <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition duration-200 font-medium">
                  Refresh Data
                </button>
              </div>
            </div>
            
            <!-- Pagination -->
            <div v-if="filteredVerifications.length > 0" class="mt-6 flex items-center justify-between">
              <div class="text-sm text-gray-500">
                Menampilkan <span class="font-medium">{{ Math.min(filteredVerifications.length, 5) }}</span> dari 
                <span class="font-medium">{{ filteredVerifications.length }}</span> pengajuan
              </div>
              <div class="flex space-x-2">
                <button class="px-3 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  Previous
                </button>
                <button class="px-3 py-1 border border-gray-300 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">
                  1
                </button>
                <button class="px-3 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  2
                </button>
                <button class="px-3 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  Next
                </button>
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
              <!-- User Info -->
              <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center">
                  <div class="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold text-xl">
                    {{ selectedSubmission.user.charAt(0) }}
                  </div>
                  <div class="ml-4">
                    <h4 class="text-lg font-bold text-gray-800">{{ selectedSubmission.user }}</h4>
                    <p class="text-sm text-gray-600">NIK: {{ selectedSubmission.nik }}</p>
                    <div class="flex items-center mt-1 text-sm text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      RT {{ selectedSubmission.rt }}/RW {{ selectedSubmission.rw }}, {{ selectedSubmission.alamat }}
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
                      <div class="p-2 rounded-lg mr-3" :class="selectedSubmission.typeBg">
                        <component :is="selectedSubmission.typeIcon" class="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p class="font-medium text-gray-800">{{ selectedSubmission.type }}</p>
                        <p class="text-sm text-gray-500">{{ selectedSubmission.desc }}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Pengajuan</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p class="font-medium text-gray-800">{{ selectedSubmission.date }}</p>
                    <p class="text-sm text-gray-500">{{ selectedSubmission.time }}</p>
                  </div>
                </div>
                
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p class="text-gray-800">{{ selectedSubmission.keterangan || 'Tidak ada keterangan tambahan' }}</p>
                  </div>
                </div>
              </div>
              
              <!-- Documents -->
              <div>
                <h4 class="text-lg font-semibold text-gray-800 mb-3">Dokumen Pendukung</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div v-for="doc in selectedSubmission.documents" :key="doc.name" 
                       class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div class="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-800">{{ doc.name }}</p>
                        <p class="text-xs text-gray-500">{{ doc.size }}</p>
                      </div>
                    </div>
                    <button class="text-emerald-600 hover:text-emerald-800">
                      <EyeIcon class="h-5 w-5" />
                    </button>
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
                <button 
                  @click="approveSubmission(selectedSubmission.id)"
                  class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                >
                  Setujui Pengajuan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Penolakan -->
      <div v-if="showRejectModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full">
          <div class="p-6">
            <!-- Modal Header -->
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-800">Tolak Pengajuan</h3>
              <button @click="showRejectModal = false" class="text-gray-400 hover:text-gray-600">
                <XMarkIcon class="h-6 w-6" />
              </button>
            </div>
            
            <!-- Reject Content -->
            <div>
              <p class="text-gray-600 mb-4">
                Anda akan menolak pengajuan dari 
                <span class="font-semibold">{{ rejectionData?.user }}</span>.
                Berikan alasan penolakan:
              </p>
              
              <div class="space-y-4">
                <!-- Alasan Penolakan -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Alasan Penolakan</label>
                  <select 
                    v-model="rejectionReason"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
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
                  <label class="block text-sm font-medium text-gray-700 mb-2">Catatan Tambahan</label>
                  <textarea 
                    v-model="additionalNotes"
                    rows="3"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Jelaskan alasan penolakan secara detail..."
                  ></textarea>
                </div>
                
                <!-- Konfirmasi -->
                <div class="bg-red-50 border border-red-200 rounded-xl p-4">
                  <div class="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0l-7.866 8.5c-.77.833-.192 2.5 1.732 2.5z" />
                    </svg>
                    <p class="text-sm text-red-700">
                      Penolakan akan mengirim notifikasi ke warga dan tidak dapat dibatalkan. 
                      Pastikan alasan penolakan sudah tepat.
                    </p>
                  </div>
                </div>
              </div>
              
              <!-- Actions -->
              <div class="mt-8 flex justify-end space-x-3">
                <button 
                  @click="showRejectModal = false"
                  class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button 
                  @click="confirmRejection"
                  :disabled="!rejectionReason"
                  :class="[
                    'px-4 py-2 rounded-lg text-white font-medium',
                    !rejectionReason 
                      ? 'bg-red-400 cursor-not-allowed' 
                      : 'bg-red-600 hover:bg-red-700'
                  ]"
                >
                  Tolak Pengajuan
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
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ClockIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  EyeIcon,
  HomeIcon,
  UserGroupIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()

// State
const pendingVerification = ref([])
const selectedFilter = ref('all')
const sortBy = ref('newest')
const showDetailModal = ref(false)
const showRejectModal = ref(false)
const selectedSubmission = ref(null)
const rejectionData = ref(null)
const rejectionReason = ref('')
const additionalNotes = ref('')
const showAdditionalNote = ref(false)

// Computed
const approvedToday = computed(() => {
  return pendingVerification.value.filter(item => item.approvedToday).length
})

const filteredVerifications = computed(() => {
  let filtered = [...pendingVerification.value]
  
  // Filter by type
  if (selectedFilter.value !== 'all') {
    filtered = filtered.filter(item => item.filterType === selectedFilter.value)
  }
  
  // Sort
  if (sortBy.value === 'newest') {
    filtered.sort((a, b) => new Date(b.date + ' ' + b.time) - new Date(a.date + ' ' + a.time))
  } else if (sortBy.value === 'oldest') {
    filtered.sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time))
  } else if (sortBy.value === 'priority') {
    filtered.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    })
  }
  
  return filtered
})

// Sample data
const distribution = ref([
  { type: 'Domisili', percentage: 35, color: 'bg-emerald-500' },
  { type: 'Tidak Mampu', percentage: 28, color: 'bg-blue-500' },
  { type: 'Usaha', percentage: 22, color: 'bg-amber-500' },
  { type: 'Lainnya', percentage: 15, color: 'bg-purple-500' }
])

const recentActivities = ref([
  {
    id: 1,
    message: 'Surat Keterangan Domisili disetujui',
    time: '10 menit yang lalu',
    icon: CheckCircleIcon,
    bgColor: 'bg-emerald-500',
    statusClass: 'bg-emerald-100 text-emerald-800'
  },
  {
    id: 2,
    message: 'Pengajuan ditolak: Surat Usaha',
    time: '1 jam yang lalu',
    icon: XCircleIcon,
    bgColor: 'bg-red-500',
    statusClass: 'bg-red-100 text-red-800'
  },
  {
    id: 3,
    message: 'Pengajuan baru: Surat Tidak Mampu',
    time: '2 jam yang lalu',
    icon: UserGroupIcon,
    bgColor: 'bg-blue-500',
    statusClass: 'bg-blue-100 text-blue-800'
  }
])

// Methods
const loadData = () => {
  // Simulasi data dari API
  pendingVerification.value = [
    {
      id: 1,
      user: 'Ahmad Santoso',
      nik: '3273010101010001',
      alamat: 'Jl. Merdeka No. 123',
      rt: '03',
      rw: '05',
      type: 'Surat Keterangan Domisili',
      desc: 'Untuk pengajuan KTP',
      date: '15 Mar 2024',
      time: '10:30 WIB',
      duration: '2 hari lalu',
      status: 'Menunggu',
      priority: 'high',
      filterType: 'domisili',
      typeBg: 'bg-emerald-500',
      typeIcon: HomeIcon,
      keterangan: 'Membutuhkan surat untuk pengurusan KTP elektronik',
      documents: [
        { name: 'KTP.pdf', size: '2.4 MB' },
        { name: 'KK.pdf', size: '1.8 MB' }
      ]
    },
    {
      id: 2,
      user: 'Siti Nurhaliza',
      nik: '3273010202020002',
      alamat: 'Jl. Sejahtera No. 45',
      rt: '02',
      rw: '04',
      type: 'Surat Keterangan Tidak Mampu',
      desc: 'Beasiswa anak sekolah',
      date: '14 Mar 2024',
      time: '14:20 WIB',
      duration: '1 hari lalu',
      status: 'Menunggu',
      priority: 'medium',
      filterType: 'tidak_mampu',
      typeBg: 'bg-blue-500',
      typeIcon: UserGroupIcon,
      keterangan: 'Untuk pengajuan beasiswa anak di SD Negeri 1',
      documents: [
        { name: 'Kartu Keluarga.pdf', size: '1.5 MB' },
        { name: 'Surat Keterangan Sekolah.pdf', size: '0.8 MB' }
      ]
    },
    {
      id: 3,
      user: 'Budi Prasetyo',
      nik: '3273010303030003',
      alamat: 'Jl. Damai No. 67',
      rt: '01',
      rw: '03',
      type: 'Surat Keterangan Usaha',
      desc: 'UMKM makanan ringan',
      date: '14 Mar 2024',
      time: '09:15 WIB',
      duration: '1 hari lalu',
      status: 'Menunggu',
      priority: 'low',
      filterType: 'usaha',
      typeBg: 'bg-amber-500',
      typeIcon: BriefcaseIcon,
      keterangan: 'Membutuhkan surat untuk legalitas usaha makanan',
      documents: [
        { name: 'Foto Usaha.jpg', size: '3.2 MB' },
        { name: 'Izin Usaha.pdf', size: '1.2 MB' }
      ]
    }
  ]
}

const openDetailModal = (item) => {
  selectedSubmission.value = item
  showDetailModal.value = true
}

const openRejectModal = (item) => {
  rejectionData.value = item
  rejectionReason.value = ''
  additionalNotes.value = ''
  showRejectModal.value = true
}

const approveSubmission = (id) => {
  // Simulasi approve
  const index = pendingVerification.value.findIndex(item => item.id === id)
  if (index !== -1) {
    pendingVerification.value.splice(index, 1)
    
    // Redirect ke halaman pembuatan surat
    router.push({
      path: '/buat-surat',
      query: { id: id }
    })
  }
}

const confirmRejection = () => {
  if (!rejectionReason.value) return
  
  // Simulasi rejection
  const index = pendingVerification.value.findIndex(item => item.id === rejectionData.value.id)
  if (index !== -1) {
    pendingVerification.value.splice(index, 1)
    
    // Tampilkan notifikasi sukses
    alert(`Pengajuan dari ${rejectionData.value.user} telah ditolak. Alasan: ${rejectionReason.value}`)
    
    // Reset modal
    showRejectModal.value = false
    rejectionData.value = null
    rejectionReason.value = ''
    additionalNotes.value = ''
  }
}

// Lifecycle
onMounted(() => {
  loadData()
})
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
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

/* Smooth transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* Table row hover effect */
tr:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
</style>