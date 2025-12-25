<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Buat Surat Persetujuan</h1>
            <p class="text-gray-600 mt-2">Verifikasi data dan buat surat resmi</p>
          </div>
          <div class="flex items-center space-x-3 mt-4 md:mt-0">
            <button 
              @click="previewSurat"
              class="px-4 py-2 bg-white border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition duration-200 flex items-center shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Preview Surat
            </button>
            <button 
              @click="downloadPDF"
              :disabled="isDownloading"
              class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-200 flex items-center shadow-sm disabled:opacity-50"
            >
              <svg v-if="isDownloading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {{ isDownloading ? 'Menyimpan...' : 'Download PDF' }}
            </button>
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
                        {{ wargaData.nama.charAt(0) }}
                      </div>
                      <div class="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full border-4 border-white flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    
                    <div class="flex-1">
                      <h3 class="text-2xl font-bold text-gray-800">{{ wargaData.nama }}</h3>
                      <div class="flex flex-wrap gap-2 mt-2">
                        <span class="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                          {{ wargaData.jenisSurat }}
                        </span>
                      </div>
                      <p class="text-gray-600 mt-3">{{ wargaData.alamat }}</p>
                    </div>
                  </div>
                </div>

                <!-- Data Pribadi -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-800 border-l-4 border-emerald-500 pl-3">Data Pribadi</h4>
                  
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="text-gray-600">NIK</span>
                      <span class="font-medium text-gray-800">{{ wargaData.nik }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Tempat, Tgl Lahir</span>
                      <span class="font-medium text-gray-800">{{ wargaData.tempatLahir }}, {{ wargaData.tanggalLahir }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Jenis Kelamin</span>
                      <span class="font-medium text-gray-800">{{ wargaData.jenisKelamin }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Agama</span>
                      <span class="font-medium text-gray-800">{{ wargaData.agama }}</span>
                    </div>
                  </div>
                </div>

                <!-- Data Alamat -->
                <div class="space-y-4">
                  <h4 class="font-semibold text-gray-800 border-l-4 border-emerald-500 pl-3">Data Alamat</h4>
                  
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="text-gray-600">{{ wargaData.desa }}</span>
                    </div>
                  </div>
                </div>

                <!-- Keterangan Pengajuan -->
                <div class="md:col-span-2 space-y-4">
                  <h4 class="font-semibold text-gray-800 border-l-4 border-emerald-500 pl-3">Keterangan Pengajuan</h4>
                  
                  <div class="bg-gray-50 p-4 rounded-lg">
                    <p class="text-gray-700">{{ wargaData.keterangan }}</p>
                  </div>
                  
                  <!-- Dokumen Pendukung -->
                  <div>
                    <h5 class="font-medium text-gray-700 mb-2">Dokumen Pendukung</h5>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div v-for="(doc, index) in wargaData.dokumen" :key="index" 
                           class="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div class="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <div>
                            <p class="text-sm font-medium text-gray-800">{{ doc.nama }}</p>
                            <p class="text-xs text-gray-500">{{ doc.ukuran }}</p>
                          </div>
                        </div>
                        <button @click="lihatDokumen(doc)" class="text-emerald-600 hover:text-emerald-800">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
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
                    <svg xmlns="http://www.w3.org2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                      v-model="suratData.nomorSurat"
                      class="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="090/xxx/xxx/2024"
                      required
                    />
                    <button 
                      type="button"
                      @click="generateNomorSurat"
                      class="px-4 py-3 bg-emerald-600 text-white rounded-r-lg hover:bg-emerald-700 transition duration-200"
                    >
                      Generate
                    </button>
                  </div>
                  <p class="text-xs text-gray-500 mt-2">
                    Format: Nomor/Kode/Jenis Surat/Tahun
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
                    v-model="suratData.namaPenandatangan"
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
                    v-model="suratData.jabatanPenandatangan"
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

                <!-- Tanggal Surat -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal Surat
                    <span class="text-red-500">*</span>
                  </label>
                  <input 
                    type="date" 
                    v-model="suratData.tanggalSurat"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                  />
                </div>

                <!-- Berlaku Sampai -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Berlaku Sampai
                    <span class="text-gray-500">(Opsional)</span>
                  </label>
                  <input 
                    type="date" 
                    v-model="suratData.berlakuSampai"
                    :min="suratData.tanggalSurat"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <!-- Isi Surat -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Isi/Pernyataan Surat
                    <span class="text-red-500">*</span>
                  </label>
                  <textarea 
                    v-model="suratData.isiSurat"
                    rows="4"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Tulis isi surat atau pernyataan resmi..."
                    required
                  ></textarea>
                  <div class="mt-2">
                    <button 
                      type="button"
                      @click="isiOtomatis"
                      class="text-sm text-emerald-600 hover:text-emerald-800 font-medium"
                    >
                      Gunakan template otomatis
                    </button>
                  </div>
                </div>

                <!-- Catatan Tambahan -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Catatan Tambahan
                    <span class="text-gray-500">(Opsional)</span>
                  </label>
                  <textarea 
                    v-model="suratData.catatan"
                    rows="2"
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
          <!-- Preview Surat -->
          <div class="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-amber-50 to-orange-50">
              <h2 class="text-xl font-semibold text-gray-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Preview Surat
              </h2>
            </div>
            
            <div class="p-6">
              <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50 min-h-[400px]">
                <!-- Template Surat -->
                <div class="bg-white p-6 shadow-inner rounded-lg">
                  <!-- Kop Surat -->
                  <div class="text-center mb-6 border-b pb-4">
                    <h3 class="text-lg font-bold uppercase">Pemerintah Desa {{ wargaData.desa }}</h3>
                    <p class="text-sm text-gray-600">Kecamatan {{ wargaData.kecamatan }}, Kabupaten {{ wargaData.kabupaten }}</p>
                    <p class="text-sm text-gray-600">Alamat: {{ wargaData.alamat }}</p>
                  </div>
                  
                  <!-- Nomor & Perihal -->
                  <div class="mb-6">
                    <div class="flex justify-between text-sm mb-2">
                      <span>Nomor: {{ suratData.nomorSurat || '______' }}</span>
                      <span>{{ wargaData.kabupaten }}, {{ tanggalFormat }}</span>
                    </div>
                    <div class="text-center font-bold text-lg mb-2">SURAT KETERANGAN</div>
                    <div class="text-center text-sm">Nomor: {{ suratData.nomorSurat || '______' }}</div>
                  </div>
                  
                  <!-- Isi Surat -->
                  <div class="mb-6 text-justify leading-relaxed">
                    <p class="mb-4">
                      Yang bertanda tangan di bawah ini, {{ suratData.namaPenandatangan || '________________' }}, 
                      {{ suratData.jabatanPenandatangan || '________________' }} Desa {{ wargaData.desa }}, 
                      dengan ini menerangkan bahwa:
                    </p>
                    
                    <div class="ml-8 mb-4">
                      <p>Nama &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {{ wargaData.nama }}</p>
                      <p>NIK &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {{ wargaData.nik }}</p>
                      <p>Tempat/Tgl Lahir : {{ wargaData.tempatLahir }}, {{ wargaData.tanggalLahir }}</p>
                      <p>Jenis Kelamin &nbsp;&nbsp;: {{ wargaData.jenisKelamin }}</p>
                      <p>Alamat &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {{ wargaData.alamat }}</p>
                    </div>
                    
                    <p class="mb-4">
                      {{ suratData.isiSurat || 'Adalah benar yang bersangkutan memerlukan Surat Keterangan ini untuk keperluan sebagaimana mestinya.' }}
                    </p>
                    
                    <p>
                      Demikian surat keterangan ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.
                    </p>
                  </div>
                  
                  <!-- Tanda Tangan -->
                  <div class="mt-12 text-center">
                    <div class="inline-block">
                      <div class="mb-16">
                        <p>{{ suratData.namaPenandatangan || '________________' }}</p>
                        <p class="text-sm">{{ suratData.jabatanPenandatangan || '________________' }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-4 text-center">
                <p class="text-sm text-gray-500">
                  Preview akan berubah sesuai dengan data yang diisi
                </p>
              </div>
            </div>
          </div>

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
                  @click="simpanDraft"
                  class="w-full px-4 py-3 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition duration-200 flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Simpan sebagai Draft
                </button>
                
                <button 
                  @click="prosesSurat"
                  :disabled="!dataTerverifikasi || !isFormValid"
                  :class="[
                    'w-full px-4 py-3 rounded-lg font-medium transition duration-200 flex items-center justify-center',
                    (!dataTerverifikasi || !isFormValid) 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-white text-emerald-700 hover:bg-gray-100'
                  ]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Proses & Selesaikan Surat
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

      <!-- Modal Preview -->
      <div v-if="showPreviewModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          <div class="p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-800">Preview Surat Lengkap</h3>
              <button @click="showPreviewModal = false" class="text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div class="border border-gray-300 rounded-lg p-8 bg-white">
              <!-- Konten surat lengkap akan ditampilkan di sini -->
              <div id="print-content">
                <!-- Isi surat lengkap untuk print -->
              </div>
            </div>
            
            <div class="mt-6 flex justify-end space-x-3">
              <button @click="showPreviewModal = false" class="px-4 py-2 border border-gray-300 rounded-lg">
                Tutup
              </button>
              <button @click="cetakSurat" class="px-4 py-2 bg-emerald-600 text-white rounded-lg">
                Cetak Surat
              </button>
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
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// State
const dataTerverifikasi = ref(false)
const isDownloading = ref(false)
const showPreviewModal = ref(false)

// Data Warga (dari query atau localStorage)
const wargaData = ref({
  id: route.query.id || 1,
  nama: 'Ahmad Santoso',
  nik: '3273010101010001',
  tempatLahir: 'Bandung',
  tanggalLahir: '15-03-1985',
  jenisKelamin: 'Laki-laki',
  agama: 'Islam',
  alamat: 'Jl. Merdeka No. 123, RT 03/RW 05',
  rt: '03',
  rw: '05',
  desa: 'Sukamaju',
  kecamatan: 'Sukasari',
  kabupaten: 'Bandung',
  provinsi: 'Jawa Barat',
  jenisSurat: 'Surat Keterangan Domisili',
  keterangan: 'Membutuhkan surat untuk pengurusan KTP elektronik',
  dokumen: [
    { nama: 'KTP.pdf', ukuran: '2.4 MB' },
    { nama: 'KK.pdf', ukuran: '1.8 MB' },
    { nama: 'Surat Pengantar RT.pdf', ukuran: '1.2 MB' }
  ]
})

// Data Surat
const suratData = ref({
  nomorSurat: '',
  namaPenandatangan: '',
  jabatanPenandatangan: '',
  tanggalSurat: new Date().toISOString().split('T')[0],
  berlakuSampai: '',
  isiSurat: '',
  catatan: ''
})

// Computed
const tanggalFormat = computed(() => {
  if (!suratData.value.tanggalSurat) return ''
  const date = new Date(suratData.value.tanggalSurat)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})

const isFormValid = computed(() => {
  return suratData.value.nomorSurat && 
         suratData.value.namaPenandatangan && 
         suratData.value.jabatanPenandatangan && 
         suratData.value.tanggalSurat &&
         suratData.value.isiSurat
})

// Methods
const loadDataFromQuery = () => {
  const id = route.query.id
  if (id) {
    // Simulasi load data dari API berdasarkan ID
    // Di sini Anda bisa fetch data dari backend
    console.log('Loading data for ID:', id)
  }
}

const generateNomorSurat = () => {
  const tahun = new Date().getFullYear()
  const randomNum = Math.floor(Math.random() * 100) + 1
  const jenis = wargaData.value.jenisSurat.includes('Domisili') ? 'SKD' : 
                wargaData.value.jenisSurat.includes('Tidak Mampu') ? 'SKTM' :
                wargaData.value.jenisSurat.includes('Usaha') ? 'SKU' : 'SK'
  
  suratData.value.nomorSurat = `${randomNum}/SK/${jenis}/${tahun}`
}

const isiOtomatis = () => {
  const jenis = wargaData.value.jenisSurat
  
  if (jenis.includes('Domisili')) {
    suratData.value.isiSurat = `Adalah benar yang bersangkutan berdomisili di alamat tersebut dan memerlukan Surat Keterangan Domisili ini untuk keperluan administrasi sebagaimana mestinya.`
  } else if (jenis.includes('Tidak Mampu')) {
    suratData.value.isiSurat = `Adalah benar yang bersangkutan termasuk keluarga kurang mampu dan memerlukan Surat Keterangan Tidak Mampu ini untuk pengajuan bantuan sosial dan beasiswa pendidikan.`
  } else if (jenis.includes('Usaha')) {
    suratData.value.isiSurat = `Adalah benar yang bersangkutan memiliki usaha ${wargaData.value.keterangan.toLowerCase()} dan memerlukan Surat Keterangan Usaha ini untuk keperluan perizinan dan pengembangan usaha.`
  } else {
    suratData.value.isiSurat = `Adalah benar yang bersangkutan memerlukan Surat Keterangan ini untuk keperluan sebagaimana mestinya.`
  }
}

const lihatDokumen = (doc) => {
  // Simulasi melihat dokumen
  alert(`Membuka dokumen: ${doc.nama}`)
  // Di implementasi sebenarnya, ini akan membuka file PDF/viewer
}

const previewSurat = () => {
  showPreviewModal.value = true
}

const downloadPDF = () => {
  isDownloading.value = true
  // Simulasi proses download
  setTimeout(() => {
    alert('Surat berhasil diunduh dalam format PDF')
    isDownloading.value = false
  }, 1500)
}

const simpanDraft = () => {
  // Simpan sebagai draft
  const draftData = {
    warga: wargaData.value,
    surat: suratData.value,
    timestamp: new Date().toISOString()
  }
  
  // Simpan ke localStorage
  const drafts = JSON.parse(localStorage.getItem('draft_surat') || '[]')
  drafts.push(draftData)
  localStorage.setItem('draft_surat', JSON.stringify(drafts))
  
  alert('Surat berhasil disimpan sebagai draft')
}

const prosesSurat = () => {
  if (!dataTerverifikasi.value) {
    alert('Verifikasi data terlebih dahulu sebelum memproses surat')
    return
  }
  
  if (!isFormValid.value) {
    alert('Lengkapi semua data surat yang diperlukan')
    return
  }
  
  // Simpan surat yang sudah diproses
  const suratSelesai = {
    id: Date.now(),
    warga: wargaData.value,
    surat: suratData.value,
    status: 'Selesai',
    tanggalProses: new Date().toISOString(),
    dibuatOleh: 'Admin Desa'
  }
  
  // Simpan ke localStorage
  const selesai = JSON.parse(localStorage.getItem('surat_selesai') || '[]')
  selesai.push(suratSelesai)
  localStorage.setItem('surat_selesai', JSON.stringify(selesai))
  
  // Redirect ke halaman selesai atau riwayat
  router.push({
    path: '/riwayat',
    query: { success: 'true', id: suratSelesai.id }
  })
}

const cetakSurat = () => {
  window.print()
}

// Lifecycle
onMounted(() => {
  loadDataFromQuery()
  // Generate nomor surat otomatis
  generateNomorSurat()
  // Set default penandatangan
  suratData.value.namaPenandatangan = 'Drs. H. Ahmad Supriyadi, M.Si.'
  suratData.value.jabatanPenandatangan = 'Kepala Desa'
  // Isi template otomatis
  isiOtomatis()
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
</style>