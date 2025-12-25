<template>
  <DefaultLayout>
    <main class="p-4 md:p-6">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800">Pengajuan Surat Baru</h1>
            <p class="text-gray-600 mt-2">Ajukan surat administrasi desa secara online</p>
          </div>
          <div class="mt-4 md:mt-0">
            <router-link 
              to="/pengajuan" 
              class="inline-flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Kembali ke Daftar
            </router-link>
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
            <span class="mt-2 text-sm font-medium text-emerald-600">Pilih Jenis Surat</span>
            <div class="absolute top-5 left-full w-32 h-0.5 bg-emerald-600 hidden md:block"></div>
          </div>
          <div class="flex flex-col items-center relative">
            <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold border-2 border-emerald-600">
              2
            </div>
            <span class="mt-2 text-sm font-medium text-gray-600">Isi Data</span>
            <div class="absolute top-5 left-full w-32 h-0.5 bg-gray-300 hidden md:block"></div>
          </div>
          <div class="flex flex-col items-center">
            <div class="w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center font-bold border-2 border-gray-300">
              3
            </div>
            <span class="mt-2 text-sm font-medium text-gray-400">Konfirmasi</span>
          </div>
        </div>
      </div>

      <!-- Form Content -->
      <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <!-- Form Header -->
        <div class="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-green-50">
          <h2 class="text-xl font-semibold text-gray-800 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Formulir Pengajuan Surat
          </h2>
          <p class="text-sm text-gray-600 mt-1">Lengkapi data berikut untuk mengajukan surat</p>
        </div>

        <!-- Form Content -->
        <div class="p-6">
          <form @submit.prevent="submitForm">
            <div class="space-y-8">

              <!-- Section 1: Jenis Surat -->
              <div class="border-b pb-8">
                <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                    1
                  </div>
                  Pilih Jenis Surat
                </h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div 
                    v-for="type in suratTypes" 
                    :key="type.id"
                    @click="selectSuratType(type)"
                    :class="[
                      'border-2 rounded-xl p-4 cursor-pointer transition-all duration-200',
                      selectedSuratType?.id === type.id 
                        ? 'border-emerald-500 bg-emerald-50 shadow-md' 
                        : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50'
                    ]"
                  >
                    <div class="flex items-center">
                      <div class="p-3 rounded-lg mr-3" :class="type.bgColor">
                        <component :is="type.icon" class="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p class="font-medium text-gray-800">{{ type.name }}</p>
                        <p class="text-xs text-gray-500 mt-1">{{ type.description }}</p>
                      </div>
                    </div>
                    <div v-if="selectedSuratType?.id === type.id" class="mt-3 pt-3 border-t border-emerald-200">
                      <p class="text-xs text-emerald-600 font-medium">✓ Dipilih</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Section 2: Data Pribadi -->
              <div class="data-pribadi">
                <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                    2
                  </div>
                  Data Pribadi
                </h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Nama Lengkap -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Nama Lengkap
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.nama"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Masukkan nama lengkap sesuai KTP"
                      required
                    />
                  </div>

                  <!-- NIK -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Nomor Induk Kependudukan (NIK)
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.nik"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="16 digit NIK"
                      required
                      maxlength="16"
                    />
                  </div>

                  <!-- Tempat, Tanggal Lahir -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Tempat Lahir
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.tempatLahir"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Kota/Kabupaten"
                      required
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Lahir
                    </label>
                    <input 
                      type="date" 
                      v-model="formData.tanggalLahir"
                      :max="today"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      required
                    />
                  </div>

                  <!-- Jenis Kelamin -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Kelamin
                    </label>
                    <div class="flex space-x-4">
                      <label class="flex items-center">
                        <input 
                          type="radio" 
                          v-model="formData.jenisKelamin"
                          value="Laki-laki"
                          class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span class="ml-2 text-gray-700">Laki-laki</span>
                      </label>
                      <label class="flex items-center">
                        <input 
                          type="radio" 
                          v-model="formData.jenisKelamin"
                          value="Perempuan"
                          class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span class="ml-2 text-gray-700">Perempuan</span>
                      </label>
                    </div>
                  </div>

                  <!-- Agama -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Agama
                    </label>
                    <select 
                      v-model="formData.agama"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      required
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
                </div>
              </div>

              <!-- Section 3: Alamat -->
              <div class="alamat-jalan">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Alamat Jalan -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Alamat Jalan
                    </label>
                    <textarea 
                      v-model="formData.alamat"
                      rows="2"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Nama jalan, nomor rumah, dusun"
                      required
                    ></textarea>
                  </div>

                </div>
              </div>

              <!-- tujuan pengajuan -->
              <div>         
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Tujuan Pengajuan Surat
                  </label>
                  <textarea 
                    v-model="formData.keterangan"
                    rows="3"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                    placeholder="Jelaskan tujuan dan keperluan surat ini"
                  ></textarea>
                  <p class="text-xs text-gray-500 mt-2">
                    Contoh: Untuk keperluan administrasi sekolah, pengajuan beasiswa, dll.
                  </p>
                </div>
              </div>

              <!-- opsional tergantung pilihan -->
              <!-- Section 3: Keterangan Tambahan -->
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                    3
                  </div>
                  Data Tambahan
                </h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Nama Ayah -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Nama Ayah
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.namaAyah"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Masukkan nama lengkap sesuai KTP"
                      required
                    />
                  </div>

                  <!-- NIK -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Nomor Induk Kependudukan (NIK)
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.nikAyah"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="16 digit NIK"
                      required
                      maxlength="16"
                    />
                  </div>

                  <!-- Tempat lahir ayah -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        Tempat Lahir
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.tempatLahirAyah"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Kota/Kabupaten"
                      required
                    />
                  </div>

                  <!-- Tanggal lahir ayah -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Lahir
                    </label>
                    <input 
                      type="date" 
                      v-model="formData.tanggalLahirAyah"
                      :max="today"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      required
                    />
                  </div>

                  <!-- Jenis Kelamin -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Kelamin
                    </label>
                    <div class="flex space-x-4">
                      <label class="flex items-center">
                        <input 
                          type="radio" 
                          v-model="formData.jenisKelaminAyah"
                          value="Laki-laki"
                          class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span class="ml-2 text-gray-700">Laki-laki</span>
                      </label>
                      <label class="flex items-center">
                        <input 
                          type="radio" 
                          v-model="formData.jenisKelaminAyah"
                          value="Perempuan"
                          class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span class="ml-2 text-gray-700">Perempuan</span>
                      </label>
                    </div>
                  </div>

                  <!-- Agama -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Agama
                    </label>
                    <select 
                      v-model="formData.agama"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      required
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

                  <!-- Pekerjaan ayah -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        Pekerjaan
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.pekerjaanAyah"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Masukan Pekerjaan"
                      required
                    />
                  </div>

                  <!-- Kewarganegaraan -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      <span class="flex items-center">
                        Kewarganegaraan
                      </span>
                    </label>
                    <input 
                      type="text" 
                      v-model="formData.kewarganegaraanAyah"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Wni/Wna"
                      required
                    />
                  </div>
                </div>

                <!-- Dokumen Pendukung -->
                <div class="mt-6">
                  <!-- Alamat Jalan -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Alamat
                    </label>
                    <textarea 
                      v-model="formData.alamatAyah"
                      rows="2"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Nama jalan, nomor rumah, dusun"
                      required
                    ></textarea>
                  </div>
                </div>

                <!-- Dokumen Pendukung -->
                <div class="mt-6">
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Dokumen Pendukung (Opsional)
                  </label>
                  <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-emerald-400 transition duration-200">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                    </svg>
                    <p class="text-gray-600 mb-2">Upload dokumen pendukung (KTP, KK, dll)</p>
                    <p class="text-xs text-gray-500">File PDF, JPG, atau PNG (max. 5MB)</p>
                    <input 
                      type="file" 
                      @change="handleFileUpload"
                      class="mt-4 mx-auto block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                  </div>
                  <div v-if="uploadedFiles.length > 0" class="mt-4">
                    <p class="text-sm font-medium text-gray-700 mb-2">File Terupload:</p>
                    <div class="space-y-2">
                      <div v-for="(file, index) in uploadedFiles" :key="index" class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <div class="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span class="text-sm text-gray-700">{{ file.name }}</span>
                          <span class="text-xs text-gray-500 ml-2">({{ formatFileSize(file.size) }})</span>
                        </div>
                        <button 
                          type="button" 
                          @click="removeFile(index)"
                          class="text-red-500 hover:text-red-700"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            

            <!-- Form Actions -->
            <div class="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <div class="text-sm text-gray-600">
                <p class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Pastikan data yang diisi sudah benar dan lengkap
                </p>
              </div>
              
              <div class="flex space-x-3">
                <button 
                  type="button"
                  @click="resetForm"
                  class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition duration-200 font-medium shadow-sm"
                >
                  Reset Form
                </button>
                <button 
                  type="submit"
                  :disabled="isSubmitting || !selectedSuratType"
                  :class="[
                    'px-6 py-3 rounded-lg font-medium transition duration-200 shadow-sm flex items-center',
                    isSubmitting || !selectedSuratType
                      ? 'bg-gray-400 cursor-not-allowed text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  ]"
                >
                  <svg v-if="isSubmitting" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ isSubmitting ? 'Mengajukan...' : 'Ajukan Surat' }}
                </button>
              </div>
            </div>

            
          </form>
        </div>
      </div>
    </main>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '../../components/DefaultLayout.vue'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  HomeIcon,
  UserGroupIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  DocumentDuplicateIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()

// Data
const selectedSuratType = ref(null)
const isSubmitting = ref(false)
const uploadedFiles = ref([])

// Jenis-jenis Surat
const suratTypes = ref([
  {
    id: 1,
    name: 'Surat Keterangan Domisili',
    description: 'Untuk kepentingan administrasi',
    icon: HomeIcon,
    bgColor: 'bg-emerald-500'
  },
  {
    id: 2,
    name: 'Surat Keterangan Tidak Mampu',
    description: 'Bantuan sosial & beasiswa',
    icon: UserGroupIcon,
    bgColor: 'bg-blue-500'
  },
  {
    id: 3,
    name: 'Surat Keterangan Usaha',
    description: 'Legalitas usaha mikro',
    icon: BriefcaseIcon,
    bgColor: 'bg-amber-500'
  },
  {
    id: 4,
    name: 'Surat Nikah',
    description: 'Persiapan pernikahan',
    icon: DocumentDuplicateIcon,
    bgColor: 'bg-pink-500'
  },
  {
    id: 5,
    name: 'Surat Keterangan Penghasilan Orang Tua',
    description: 'Informasi & Usaha',
    icon: BuildingOfficeIcon,
    bgColor: 'bg-purple-500'
  },
  {
    id: 6,
    name: 'Surat Keterangan Lainnya',
    description: 'Keperluan khusus',
    icon: DocumentDuplicateIcon,
    bgColor: 'bg-gray-500'
  }
])

// Form Data
const formData = ref({
  nama: '',
  nik: '',
  tempatLahir: '',
  tanggalLahir: '',
  jenisKelamin: '',
  agama: '',
  alamat: '',
  rt: '',
  rw: '',
  desa: '',
  kecamatan: '',
  kabupaten: '',
  provinsi: '',
  keterangan: ''
})

// Computed Properties
const today = computed(() => {
  const now = new Date()
  return now.toISOString().split('T')[0]
})

// Methods
const selectSuratType = (type) => {
  selectedSuratType.value = type
}

const handleFileUpload = (event) => {
  const files = Array.from(event.target.files)
  // Validasi ukuran file (max 5MB)
  const validFiles = files.filter(file => file.size <= 5 * 1024 * 1024)
  uploadedFiles.value.push(...validFiles)
  
  if (validFiles.length < files.length) {
    alert('Beberapa file melebihi ukuran maksimum 5MB')
  }
}

const removeFile = (index) => {
  uploadedFiles.value.splice(index, 1)
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const resetForm = () => {
  selectedSuratType.value = null
  formData.value = {
    nama: '',
    nik: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    agama: '',
    alamat: '',
    rt: '',
    rw: '',
    desa: '',
    kecamatan: '',
    kabupaten: '',
    provinsi: '',
    keterangan: ''
  }
  uploadedFiles.value = []
}

const submitForm = async () => {
  if (!selectedSuratType.value) {
    alert('Silakan pilih jenis surat terlebih dahulu')
    return
  }

  // Validasi NIK (16 digit)
  if (formData.value.nik.length !== 16) {
    alert('NIK harus terdiri dari 16 digit angka')
    return
  }

  isSubmitting.value = true

  try {
    // Simulasi proses pengajuan
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Simpan ke localStorage untuk demo
    const submissions = JSON.parse(localStorage.getItem('pengajuan_surat') || '[]')
    const newSubmission = {
      id: Date.now(),
      jenisSurat: selectedSuratType.value.name,
      ...formData.value,
      files: uploadedFiles.value.map(file => file.name),
      tanggalPengajuan: new Date().toISOString(),
      status: 'Menunggu'
    }
    
    submissions.push(newSubmission)
    localStorage.setItem('pengajuan_surat', JSON.stringify(submissions))
    
    alert('Pengajuan surat berhasil dikirim!')
    router.push('/pengajuan')
    
  } catch (error) {
    console.error('Error:', error)
    alert('Terjadi kesalahan saat mengajukan surat')
  } finally {
    isSubmitting.value = false
  }
}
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

/* Animation for selected card */
.border-emerald-500 {
  transition: all 0.3s ease;
}

/* File upload hover effect */
.border-dashed:hover {
  border-color: #10b981;
}
</style>