<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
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

      <!-- Header -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Profil Saya</h1>
            <p class="text-gray-600 mt-2">Kelola data pribadi dan informasi akun</p>
          </div>
          <div class="mt-4 md:mt-0">
            <button 
              @click="resetForm"
              class="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 shadow-sm mr-3"
            >
              Reset Perubahan
            </button>
            <button 
              @click="updateProfile"
              :disabled="!isFormChanged || isSaving"
              :class="[
                'px-4 py-2 rounded-lg transition duration-200 shadow-sm flex items-center',
                (!isFormChanged || isSaving) 
                  ? 'bg-gray-400 cursor-not-allowed text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              ]"
            >
              <svg v-if="isSaving" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              {{ isSaving ? 'Menyimpan...' : 'Simpan Perubahan' }}
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Form Profil -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <!-- Header Form -->
            <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-green-50">
              <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Data Pribadi
              </h2>
              <p class="text-sm text-gray-600 mt-1">Lengkapi informasi pribadi Anda</p>
            </div>

            <!-- Form Content -->
            <div class="p-6">
              <div class="space-y-8">
                <!-- Foto Profil & Info Dasar -->
                <div class="border-b pb-8">
                  <div class="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-6">
                    

                    <!-- Info Dasar -->
                    <div class="flex-1">
                      <h3 class="text-2xl font-bold text-gray-800">{{ userData.name }}</h3>
                      <div class="flex flex-wrap gap-2 mt-2">
                        <span class="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                          {{ userData.role }}
                        </span>
                        <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {{ userData.status_warga || 'Warga Desa' }}
                        </span>
                      </div>
                      <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="flex items-center text-gray-600">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span>{{ userData.email }}</span>
                        </div>
                        <div class="flex items-center text-gray-600">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span>{{ userData.telepon || 'Belum diisi' }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Form Fields -->
                <div class="space-y-6">
                  <!-- Nama Lengkap -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Nama Lengkap
                        <span class="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.name"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Masukkan nama lengkap"
                        required
                      />
                    </div>

                    <!-- NIK -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Nomor Induk Kependudukan (NIK)
                        <span class="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.nik"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="16 digit NIK"
                        maxlength="16"
                        required
                      />
                      <p class="text-xs text-gray-500 mt-2">16 digit angka tanpa spasi</p>
                    </div>
                  </div>

                  <!-- Data Kelahiran -->
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tempat Lahir
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.tmpt_lahir"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Kota/Kabupaten"
                      />
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tanggal Lahir
                      </label>
                      <input 
                        type="date" 
                        v-model="formData.tgl_lahir"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      />
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Jenis Kelamin
                      </label>
                      <select 
                        v-model="formData.jns_kelamin"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      >
                        <option value="" disabled>Pilih Jenis Kelamin</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>
                  </div>

                  <!-- Data Pendidikan -->
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Pendidikan
                      </label>
                      <select 
                        v-model="formData.pendidikan"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      >
                        <option value="" disabled>Pilih Pendidikan</option>
                        <option value="Tidak Sekolah">Tidak Sekolah</option>
                        <option value="SD/Sederajat">SD / Sederajat</option>
                        <option value="SMP/MTs">SMP / MTs</option>
                        <option value="SMA/SMK/MA">SMA / SMK / MA</option>
                        <option value="Diploma">D3</option>
                        <option value="S1 Sarjana">S1 (Sarjana)</option>
                        <option value="S2 Magister">S2 (Magister)</option>
                        <option value="S3 Doktor">S3 (Doktor)</option>
                      </select>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Kewarganegaraan
                      </label>
                      <select 
                        v-model="formData.kewarganegaraan"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      >
                        <option value="" disabled>Pilih Kewarganegaraan</option>
                        <option value="WNI">WNI</option>
                        <option value="WMA">WMA</option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Pekerjaan
                      </label>
                      <select 
                        v-model="formData.pekerjaan"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                       placeholder="Pilih Pekerjaan">
                        <option value="" disabled selected>Pilih Pekerjaan</option>
                        <option value="Pelajar/Mahasiswa">Pelajar / Mahasiswa</option>
                        <option value="PNS">PNS</option>
                        <option value="TNI/POLRI">TNI / POLRI</option>
                        <option value="Karyawan Swasta">Karyawan Swasta</option>
                        <option value="Wiraswasta">Wiraswasta</option>
                        <option value="Freelancer">Freelancer</option>
                        <option value="Petani">Petani</option>
                        <option value="Buruh">Buruh</option>
                        <option value="Pedagang">Pedagang</option>
                        <option value="Guru/Dosen">Guru / Dosen</option>
                        <option value="Ibu Rumah Tangga">Ibu Rumah Tangga</option>
                        <option value="Belum Bekerja">Belum Bekerja</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                  </div>

                  <!-- Agama & Status -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Agama
                      </label>
                      <select 
                        v-model="formData.agama"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      >
                        <option value="" disabled>Pilih Agama</option>
                        <option value="Islam">Islam</option>
                        <option value="Kristen">Kristen</option>
                        <option value="Katolik">Katolik</option>
                        <option value="Hindu">Hindu</option>
                        <option value="Buddha">Buddha</option>
                        <option value="Konghucu">Konghucu</option>
                      </select>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Status Warga
                      </label>
                      <select 
                        v-model="formData.status_warga"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      >
                        <option value="" disabled>Pilih Status</option>
                        <option value="Warga Tetap">Warga Tetap</option>
                        <option value="Warga Sementara">Warga Sementara</option>
                        <option value="Warga Pendatang">Warga Pendatang</option>
                        <option value="Warga Pindah">Warga Pindah</option>
                      </select>
                    </div>
                  </div>

                  <!-- Alamat Lengkap -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Alamat Lengkap
                    </label>
                    <textarea 
                      v-model="formData.alamat"
                      rows="3"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Jl. Nama Jalan No. XX, RT/RW, Desa/Kelurahan, Kecamatan"
                    ></textarea>
                    <p class="text-xs text-gray-500 mt-2">Isi alamat lengkap sesuai KTP</p>
                  </div>

                  <!-- Nomor Telepon -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Telepon/HP
                    </label>
                    <input 
                      type="tel" 
                      v-model="formData.telepon"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="08xxxxxxxxxx"
                      maxlength="13"
                    />
                    <p class="text-xs text-gray-500 mt-2">Format: 08xxxxxxxxxx</p>
                  </div>
                </div>
              </div>

              <!-- Email Info (Read-only) -->
              <div class="mt-8 pt-6 border-t border-gray-200">
                <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div class="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-blue-800">Informasi Akun</p>
                      <p class="text-sm text-blue-700 mt-1">
                        Email: <span class="font-semibold">{{ userData.email }}</span> (tidak dapat diubah)
                      </p>
                      <p class="text-sm text-blue-700">
                        Role: <span class="font-semibold">{{ userData.role }}</span>
                      </p>
                      <p class="text-xs text-blue-600 mt-2">
                        Untuk perubahan email atau password, silakan hubungi administrator.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">

          <!-- Info Keamanan -->
          <div class="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-lg p-6 text-white">
            <h3 class="text-xl font-bold mb-6">Keamanan Akun</h3>
            
            <div class="space-y-4">
              <div class="flex items-center">
                <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium">Password</p>
                  <p class="text-sm opacity-90">Terakhir diubah 30 hari lalu</p>
                </div>
              </div>
              
              <div class="flex items-center">
                <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium">Aktivitas Terakhir</p>
                  <p class="text-sm opacity-90">Hari ini, 10:30 WIB</p>
                </div>
              </div>
            </div>
            
            <button class="w-full mt-6 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition duration-200">
              Ubah Password
            </button>
          </div>

          
        </div>
      </div>

      
    </main>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '../../components/DefaultLayout.vue'
import { ref, computed, onMounted } from 'vue'
import api from '../../axios'

// State
const userData = ref({})
const formData = ref({})
const originalData = ref({})
const isSaving = ref(false)
const userId = ref(null)

// Toast State
const showSuccessToast = ref(false)
const showErrorToast = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Computed
const isFormChanged = computed(() => {
  return JSON.stringify(formData.value) !== JSON.stringify(originalData.value)
})

// Methods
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
    }, 4000)
  }
}

// Helper: Format tanggal ISO (2023-01-01T00:00:00.000Z) ke YYYY-MM-DD untuk input HTML
const formatDateForInput = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toISOString().split('T')[0]
}

const loadUserData = async () => {
  try {
    const token = localStorage.getItem('token')
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
    
    // Ambil ID dari localStorage (pastikan key-nya sesuai, biasanya '_id' atau 'id')
    userId.value = storedUser.id || storedUser._id 

    if (!token || !userId.value) {
      window.location.href = '/login'
      return
    }

    // Panggil Endpoint GET /profil/:id
    const response = await api.get(`/profil/${userId.value}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (response.data.message === 'success') {
      const data = response.data.data

      // Simpan data asli dari server
      userData.value = data

      // Clone ke formData dan format tanggal agar terbaca di input type="date"
      formData.value = { 
        ...data,
        tgl_lahir: formatDateForInput(data.tgl_lahir)
      }
      
      // Simpan copy untuk perbandingan isFormChanged
      originalData.value = JSON.parse(JSON.stringify(formData.value))
    }

  } catch (error) {
    console.error('Error loading user data:', error)
    showToast('error', 'Gagal memuat profil. Silakan coba lagi.')
    if (error.response && error.response.status === 404) {
      // Tidak perlu showToast lagi karena sudah ada di atas
    }
  }
}

const updateProfile = async () => {
  if (!isFormChanged.value) {
    showToast('error', 'Tidak ada perubahan yang perlu disimpan.')
    return
  }

  // Frontend Validation (mirroring backend requirements somewhat)
  if (!formData.value.name || !formData.value.nik || !formData.value.status_warga) {
    showToast('error', 'Harap lengkapi field wajib (Nama, NIK, Status Warga)')
    return
  }

  if (String(formData.value.nik).length !== 16) {
    showToast('error', 'NIK harus 16 digit angka')
    return
  }

  isSaving.value = true

  try {
    const token = localStorage.getItem('token')
    
    // Payload sesuai controller: updateProfil
    const payload = {
      name: formData.value.name,
      nik: formData.value.nik,
      jns_kelamin: formData.value.jns_kelamin,
      pendidikan: formData.value.pendidikan,
      kewarganegaraan: formData.value.kewarganegaraan,
      pekerjaan: formData.value.pekerjaan,
      tmpt_lahir: formData.value.tmpt_lahir,
      tgl_lahir: formData.value.tgl_lahir, // format YYYY-MM-DD string is fine
      agama: formData.value.agama,
      alamat: formData.value.alamat,
      telepon: formData.value.telepon,
      status_warga: formData.value.status_warga
    }

    // Panggil Endpoint PUT /profil/:id
    const response = await api.put(`/profil/${userId.value}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    if (response.data.message === 'success') {
      const updatedData = response.data.data
      
      // Update state lokal
      userData.value = updatedData
      
      // Update format tanggal di form agar tetap sinkron
      formData.value = {
        ...updatedData,
        tgl_lahir: formatDateForInput(updatedData.tgl_lahir)
      }
      originalData.value = JSON.parse(JSON.stringify(formData.value))
      
      // Update localStorage agar data di header/session tetap fresh
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}')
      localStorage.setItem('user', JSON.stringify({ ...currentUser, ...updatedData }))

      showToast('success', 'Profil berhasil diperbarui!')
    }

  } catch (error) {
    console.error('Error updating profile:', error)
    
    // Handle error spesifik dari backend (status 402, 404, 500)
    if (error.response) {
       // Status 402 sesuai controller Anda untuk validasi
      if (error.response.status === 402) {
        showToast('error', `Gagal menyimpan: ${error.response.data.message}`)
      } else if (error.response.status === 404) {
        showToast('error', 'User tidak ditemukan di sistem.')
      } else {
        showToast('error', `Terjadi kesalahan: ${error.response.data.message || 'Internal Server Error'}`)
      }
    } else {
      showToast('error', 'Terjadi kesalahan koneksi.')
    }
  } finally {
    isSaving.value = false
  }
}

const resetForm = () => {
  if (confirm('Anda yakin ingin membatalkan semua perubahan?')) {
    formData.value = JSON.parse(JSON.stringify(originalData.value))
    showToast('success', 'Perubahan telah direset')
  }
}

// Lifecycle
onMounted(() => {
  loadUserData()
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

/* Smooth transitions */
input, select, textarea {
  transition: all 0.2s ease-in-out;
}

/* Toast Animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>