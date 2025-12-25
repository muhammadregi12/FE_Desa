<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center min-h-[60vh]">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600"></div>
        <p class="mt-4 text-gray-600">Memuat data pengajuan...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="flex flex-col items-center justify-center min-h-[60vh]">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h4 class="text-lg font-semibold text-gray-700 mb-2">Gagal memuat data</h4>
        <p class="text-gray-500 max-w-md text-center mb-6">{{ error }}</p>
        <button 
          @click="goBack"
          class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition duration-200 font-medium"
        >
          Kembali ke Proses Surat
        </button>
      </div>

      <!-- Main Content -->
      <div v-else>
        <!-- Header -->
        <div class="mb-8">
          <div class="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Buat Surat Persetujuan</h1>
              <p class="text-gray-600 mt-2">Verifikasi data dan buat surat resmi untuk {{ wargaData.name || 'Warga' }}</p>
            </div>
            
          </div>
        </div>

        <!-- Progress Steps -->
        <div class="mb-8">
          <div class="flex items-center justify-between max-w-3xl mx-auto">
            <div class="flex flex-col items-center relative">
              <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shadow-lg">
                1
              </div>
              <span class="mt-2 text-sm font-medium text-emerald-600">Verifikasi Data</span>
            </div>
            <div class="flex-1 h-0.5 bg-emerald-600 mx-4"></div>
            <div class="flex flex-col items-center relative">
              <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shadow-lg">
                2
              </div>
              <span class="mt-2 text-sm font-medium text-emerald-600">Isi Data Surat</span>
            </div>
            <div class="flex-1 h-0.5 bg-emerald-600 mx-4"></div>
            <div class="flex flex-col items-center relative">
              <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold border-2 border-emerald-600">
                3
              </div>
              <span class="mt-2 text-sm font-medium text-gray-600">Selesai</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Data Warga & Form -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Data Warga -->
            <div class="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-green-50">
                <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Data Warga Pengaju
                </h2>
                <p class="text-sm text-gray-600 mt-1">Verifikasi kebenaran data warga</p>
              </div>
              
              <div class="p-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Foto & Info Utama -->
                  <div class="md:col-span-2">
                    <div class="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 p-4 bg-gray-50 rounded-xl">
                      <div class="relative">
                        <div class="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                          {{ getInitial(wargaData.name) }}
                        </div>
                        <div class="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full border-4 border-white flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      
                      <div class="flex-1">
                        <h3 class="text-2xl font-bold text-gray-800">{{ wargaData.name || 'Nama tidak tersedia' }}</h3>
                        <div class="flex flex-wrap gap-2 mt-2">
                          <span class="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                            {{ pengajuanData.jenis_surat }}
                          </span>
                          <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            {{ pengajuanData.keperluan || 'Tidak ada keperluan' }}
                          </span>
                        </div>
                        <p class="text-gray-600 mt-3">{{ wargaData.alamat || 'Alamat tidak tersedia' }}</p>
                      </div>
                    </div>
                  </div>

                  <!-- Data Pribadi -->
                  <div class="space-y-4">
                  <h4 class="font-semibold text-gray-800 border-l-4 border-emerald-500 pl-3">Data Pribadi</h4>
                  
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="text-gray-600">NIK</span>
                      <span class="font-medium text-gray-800">{{ pengajuanData.data_surat?.nik || 'N/A' }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Tempat, Tgl Lahir</span>
                      <span class="font-medium text-gray-800">
                        {{ pengajuanData.data_surat?.tempat_lahir || 'N/A' }}, 
                        {{ formatDate(pengajuanData.data_surat?.tanggal_lahir) }}
                      </span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Jenis Kelamin</span>
                      <span class="font-medium text-gray-800">{{ pengajuanData.data_surat?.jenis_kelamin || 'N/A' }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Agama</span>
                      <span class="font-medium text-gray-800">{{ pengajuanData.data_surat?.agama || 'N/A' }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Pendidikan</span>
                      <span class="font-medium text-gray-800">{{ pengajuanData.data_surat?.pendidikan || 'N/A' }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Pekerjaan</span>
                      <span class="font-medium text-gray-800">{{ pengajuanData.data_surat?.pekerjaan || 'N/A' }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Kewarganegaraan</span>
                      <span class="font-medium text-gray-800">{{ pengajuanData.data_surat?.kewarganegaraan || 'N/A' }}</span>
                    </div>
                  </div>
                </div>

                  <!-- Data Alamat Lengkap -->
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-800 border-l-4 border-emerald-500 pl-3">Alamat Lengkap</h4>
                    
                    <div class="space-y-3">
                      <div class="flex justify-between">
                        <span class="text-gray-600">{{ wargaData.alamat }}</span>
                      </div>
                      
                    </div>
                  </div>

                  <!-- Keterangan Pengajuan -->
                  <div class="md:col-span-2 space-y-4">
                    <h4 class="font-semibold text-gray-800 border-l-4 border-emerald-500 pl-3">Keterangan Pengajuan</h4>
                  
                    <div class="bg-gray-50 p-4 rounded-lg">
                      <p class="text-gray-700">{{ pengajuanData.keperluan || 'Tidak ada keterangan tambahan' }}</p>
                      <p class="text-xs text-gray-500 mt-2">
                        <span class="font-medium">Jenis Surat:</span> {{ pengajuanData.jenis_surat }} | 
                        <span class="font-medium">Diajukan:</span> {{ formatDateTime(pengajuanData.createdAt) }}
                      </p>
                    </div>
                    
                    <!-- Dokumen Lampiran -->
                    <div v-if="pengajuanData.dokumen && pengajuanData.dokumen.length > 0" class="mt-4">
                      <h5 class="font-medium text-gray-700 mb-2">Dokumen Lampiran:</h5>
                      <div class="space-y-2">
                        <div v-for="(doc, index) in pengajuanData.dokumen" :key="index" 
                             class="flex items-center justify-between p-3 bg-white border rounded-lg hover:bg-gray-50">
                          <div class="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <div>
                              <p class="text-sm font-medium text-gray-800">{{ doc.nama_dokumen || `Dokumen ${index + 1}` }}</p>
                              <p class="text-xs text-gray-500">{{ doc.ukuran || 'Ukuran tidak diketahui' }}</p>
                            </div>
                          </div>
                          <button 
                            @click="lihatDokumen(doc)"
                            class="text-emerald-600 hover:text-emerald-800 text-sm font-medium"
                          >
                            Lihat
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Data Ayah (jika ada) -->
                <div v-if="pengajuanData.jenis_surat === 'Surat Keterangan Tidak Mampu' || pengajuanData.jenis_surat === 'Surat Keterangan Penghasilan Orang Tua'" 
                    class="md:col-span-2 space-y-4 mt-4">
                  <h4 class="font-semibold text-gray-800 border-l-4 border-blue-500 pl-3 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Data Ayah
                  </h4>
                  
                  <div class="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Nama Lengkap Ayah</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_namaAyah || 'N/A' }}</p>
                        </div>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">NIK Ayah</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_nikAyah || 'N/A' }}</p>
                        </div>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Tempat, Tgl Lahir</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">
                            {{ pengajuanData.data_surat?.ayah_tempatLahirAyah || 'N/A' }}, 
                            {{ formatDate(pengajuanData.data_surat?.ayah_tanggalLahirAyah) }}
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Jenis Kelamin</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_jenisKelaminAyah || 'N/A' }}</p>
                        </div>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Agama</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_agamaAyah || 'N/A' }}</p>
                        </div>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Pekerjaan</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_pekerjaanAyah || 'N/A' }}</p>
                        </div>
                      </div>
                      
                      <div>
                        <label class="block text-xs font-medium text-gray-600 mb-1">Kewarganegaraan</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_kewarganegaraanAyah || 'N/A' }}</p>
                        </div>
                      </div>
                      
                      <div class="md:col-span-2">
                        <label class="block text-xs font-medium text-gray-600 mb-1">Alamat Ayah</label>
                        <div class="p-2 bg-white rounded border">
                          <p class="text-sm text-gray-800">{{ pengajuanData.data_surat?.ayah_alamatAyah || 'N/A' }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Verifikasi Data -->
                <div class="mt-8 pt-6 border-t border-gray-200">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <input 
                        type="checkbox" 
                        id="verifikasi" 
                        v-model="dataTerverifikasi"
                        class="h-5 w-5 text-emerald-600 rounded focus:ring-emerald-500"
                      />
                      <label for="verifikasi" class="ml-2 text-gray-700 font-medium">
                        Data sudah dicek dan sesuai dengan dokumen
                      </label>
                    </div>
                    <span v-if="dataTerverifikasi" class="text-sm text-emerald-600 font-medium flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Terverifikasi
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Form Data Surat -->
            <div class="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-cyan-50">
                <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Data Surat Resmi
                </h2>
                <p class="text-sm text-gray-600 mt-1">Isi informasi untuk surat resmi</p>
              </div>
              
              <div class="p-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Nomor Surat -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Surat
                      <span class="text-red-500">*</span>
                    </label>
                    <div class="flex">
                      <input 
                        type="text" 
                        v-model="suratData.no_surat"
                        class="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        placeholder="001/SKD/XI/2024"
                        required
                      />
                      <button 
                        @click="generateNomorSurat"
                        type="button"
                        class="px-4 py-3 bg-emerald-100 text-emerald-700 border border-emerald-300 rounded-r-lg hover:bg-emerald-200 transition duration-200"
                      >
                        Generate
                      </button>
                    </div>
                    <p class="text-xs text-gray-500 mt-2">
                      Format: Nomor/Jenis Surat/Bulan/Tahun
                    </p>
                  </div>

                  <!-- Tanda Tangan -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Nama Penanda Tangan
                      <span class="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      v-model="suratData.ttd"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Nama lengkap penanda tangan"
                      required
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Jabatan Penanda Tangan
                      <span class="text-red-500">*</span>
                    </label>
                    <select 
                      v-model="suratData.jabatan_penandatangan"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    >
                      <option value="" disabled>Pilih Jabatan</option>
                      <option value="Kepala Desa">Kepala Desa</option>
                      <option value="Sekretaris Desa">Sekretaris Desa</option>
                      <option value="Kasi Pemerintahan">Kasi Pemerintahan</option>
                      <option value="Kasi Pelayanan">Kasi Pelayanan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <!-- Catatan Admin -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Catatan Admin
                      <span class="text-gray-500">(Opsional)</span>
                    </label>
                    <textarea 
                      v-model="suratData.catatan_admin"
                      rows="3"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Catatan internal atau instruksi khusus..."
                    ></textarea>
                  </div>

                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar & Preview -->
          <div class="space-y-6">
            

            <!-- Action Panel -->
            <div class="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl shadow-lg p-6 text-white">
              <h3 class="text-xl font-bold mb-4">Aksi</h3>
              
              <div class="space-y-4">
                <div class="bg-white/10 rounded-xl p-4">
                  <div class="flex items-center justify-between mb-2">
                    <span class="font-medium">Status Verifikasi</span>
                    <span v-if="dataTerverifikasi" class="text-emerald-300 font-bold">✓</span>
                    <span v-else class="text-amber-300 font-bold">!</span>
                  </div>
                  <p class="text-sm opacity-90">
                    {{ dataTerverifikasi ? 'Data telah diverifikasi' : 'Verifikasi data terlebih dahulu' }}
                  </p>
                </div>
                
                <div class="space-y-3">
                  <button 
                    @click="prosesSurat"
                    :disabled="!dataTerverifikasi || !isFormValid || isProcessing"
                    :class="[
                      'w-full px-4 py-3 rounded-lg font-medium transition duration-200 flex items-center justify-center',
                      (!dataTerverifikasi || !isFormValid || isProcessing)
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-white text-emerald-700 hover:bg-gray-100'
                    ]"
                  >
                    <svg v-if="isProcessing" class="animate-spin -ml-1 mr-2 h-4 w-4 text-emerald-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {{ isProcessing ? 'Memproses...' : 'Proses & Selesaikan Surat' }}
                  </button>
                </div>
                
                <div class="pt-4 border-t border-white/20">
                  <p class="text-sm opacity-90">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Surat akan tercatat dalam sistem setelah diproses
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>

      

      <!-- Success Toast -->
      <transition name="fade">
        <div v-if="showSuccessToast" class="fixed top-4 right-4 z-50">
          <div class="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ successMessage }}
          </div>
        </div>
      </transition>

      <!-- Error Toast -->
      <transition name="fade">
        <div v-if="showErrorToast" class="fixed top-4 right-4 z-50">
          <div class="bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ errorMessage }}
          </div>
        </div>
      </transition>
    </main>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '../../components/DefaultLayout.vue'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../axios'

const route = useRoute()
const router = useRouter()

// State
const loading = ref(true)
const error = ref('')
const pengajuanData = ref({})
const wargaData = ref({})
const dataTerverifikasi = ref(false)
const isProcessing = ref(false)
const isSaving = ref(false)
const showPreviewModal = ref(false)

// Toast notifications
const showSuccessToast = ref(false)
const showErrorToast = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Data Surat (sesuai dengan API accSurat)
const suratData = ref({
  no_surat: '',
  ttd: '',
  catatan_admin: '',
  jabatan_penandatangan: 'Kepala Desa'
})

// waktu
const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A'
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (e) {
    return dateString
  }
}

// Computed Properties
const tanggalFormat = computed(() => {
  const date = new Date()
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})

const isFormValid = computed(() => {
  return suratData.value.no_surat && 
         suratData.value.ttd && 
         suratData.value.jabatan_penandatangan
})


// Helper Functions
const getInitial = (name) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  } catch (e) {
    return dateString
  }
}


// API Methods
const fetchSuratData = async () => {
  try {
    loading.value = true
    error.value = ''
    
    const suratId = route.query.id
    if (!suratId) {
      error.value = 'ID surat tidak ditemukan'
      loading.value = false
      return
    }
    
    // Fetch data surat dengan populate user
    const response = await api.get(`/getSuratById/${suratId}`)
    
    if (response.data.message === 'success') {
      pengajuanData.value = response.data.data
      
      // Check jika surat sudah diproses
      if (pengajuanData.value.status_surat !== 'pending') {
        error.value = 'Surat ini sudah diproses sebelumnya'
        setTimeout(() => {
          router.push('/proses/surat')
        }, 3000)
        return
      }
      
      // Set warga data
      if (pengajuanData.value.user_id) {
        wargaData.value = pengajuanData.value.user_id
      }
      
      // Generate nomor surat otomatis
      generateNomorSurat()
      
      // Set default penandatangan
      suratData.value.ttd = 'Drs. H. Ahmad Supriyadi, M.Si.'
      
    } else {
      throw new Error(response.data.message || 'Gagal mengambil data')
    }
  } catch (err) {
    console.error('Error fetching surat data:', err)
    error.value = err.response?.data?.message || 'Gagal memuat data pengajuan'
    
    if (err.response?.status === 404) {
      setTimeout(() => {
        router.push('/proses/surat')
      }, 2000)
    }
  } finally {
    loading.value = false
  }
}

const generateNomorSurat = () => {
  const tahun = new Date().getFullYear()
  const bulan = new Date().toLocaleDateString('id-ID', { month: 'numeric' })
  const jenis = pengajuanData.value.jenis_surat
  
  const prefix = {
    'domisili': 'SKD',
    'tidak_mampu': 'SKTM',
    'usaha': 'SKU'
  }[jenis] || 'SK'
  
  // Generate random sequence (001-999)
  const randomSeq = Math.floor(Math.random() * 999) + 1
  const seq = randomSeq.toString().padStart(3, '0')
  
  suratData.value.no_surat = `${seq}/${prefix}/${bulan}/${tahun}`
}

const prosesSurat = async () => {
  try {
    if (!dataTerverifikasi.value) {
      showToast('error', 'Verifikasi data terlebih dahulu')
      return
    }

    if (!isFormValid.value) {
      showToast('error', 'Lengkapi semua data surat yang diperlukan')
      return
    }

    isProcessing.value = true

    const suratId = route.query.id
    
    // Panggil API accSurat
    const response = await api.put(`/accSurat/${suratId}`, {
      no_surat: suratData.value.no_surat,
      ttd: suratData.value.ttd,
      catatan_admin: suratData.value.catatan_admin,
      jabatan_penandatangan: suratData.value.jabatan_penandatangan
    })

    if (response.data.message === 'success') {
      showToast('success', 'Surat berhasil diproses dan disetujui')
      
      // Redirect ke halaman proses surat setelah 2 detik
      setTimeout(() => {
        router.push('/proses/surat')
      }, 2000)
    } else {
      throw new Error(response.data.message || 'Gagal memproses surat')
    }
  } catch (err) {
    console.error('Error processing surat:', err)
    showToast('error', err.response?.data?.message || 'Gagal memproses surat')
  } finally {
    isProcessing.value = false
  }
}


const goBack = () => {
  router.push('/proses/surat')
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

// Lifecycle
onMounted(() => {
  fetchSuratData()
})
</script>

<style scoped>
/* Print styles */
@media print {
  body * {
    visibility: hidden;
  }
  #print-content, #print-content * {
    visibility: visible;
  }
  #print-content {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
  }
}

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
</style>