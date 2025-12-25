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
                  <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold text-gray-800 flex items-center">
                      <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                        2
                      </div>
                      Data Pribadi
                    </h3>
                    <div class="text-sm text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Data terisi otomatis dari profil Anda
                    </div>
                  </div>

                  <!-- Info Update Data -->
                  <div v-if="isLoading" class="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div class="flex items-center">
                      <svg class="animate-spin h-5 w-5 mr-3 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span class="text-blue-700">Memuat data profil...</span>
                    </div>
                  </div>

                  <div v-else class="mb-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div class="flex items-start">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-emerald-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p class="text-emerald-700 font-medium">Data pribadi telah terisi otomatis</p>
                        <p class="text-emerald-600 text-sm mt-1">
                          Data diambil dari profil Anda. Jika ingin mengupdate data, silakan pergi ke 
                          <router-link to="/profil" class="font-bold underline hover:text-emerald-800">
                            halaman profil
                          </router-link>.
                        </p>
                      </div>
                    </div>
                  </div>
                  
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
                      <div class="relative">
                        <input 
                          type="text" 
                          v-model="formData.nama"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="Masukkan nama lengkap sesuai KTP"
                          required
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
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
                      <div class="relative">
                        <input 
                          type="text" 
                          v-model="formData.nik"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="16 digit NIK"
                          required
                          maxlength="16"
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <!-- Tempat, Tanggal Lahir -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tempat Lahir
                      </label>
                      <div class="relative">
                        <input 
                          type="text" 
                          v-model="formData.tempatLahir"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="Kota/Kabupaten"
                          required
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tanggal Lahir
                      </label>
                      <div class="relative">
                        <input 
                          type="date" 
                          v-model="formData.tanggalLahir"
                          :max="today"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          required
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <!-- pendidikan -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Pekerjaan
                      </label>
                      <div class="relative">
                        <input 
                          type="text" 
                          v-model="formData.pekerjaan"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="Kota/Kabupaten"
                          required
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Pendidikan
                      </label>
                      <div class="relative">
                        <input 
                          type="text" 
                          v-model="formData.pendidikan"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="Kota/Kabupaten"
                          required
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Kewarganegaraan
                      </label>
                      <div class="relative">
                        <input 
                          type="text" 
                          v-model="formData.kewarganegaraan"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="Kota/Kabupaten"
                          required
                          disabled
                        />
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    

                    <!-- Jenis Kelamin -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Jenis Kelamin
                      </label>
                      <div class="flex space-x-4">
                        <label class="flex items-center opacity-70">
                          <input 
                            type="radio" 
                            v-model="formData.jenisKelamin"
                            value="Laki-laki"
                            class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                            disabled
                          />
                          <span class="ml-2 text-gray-700">Laki-laki</span>
                        </label>
                        <label class="flex items-center opacity-70">
                          <input 
                            type="radio" 
                            v-model="formData.jenisKelamin"
                            value="Perempuan"
                            class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                            disabled
                          />
                          <span class="ml-2 text-gray-700">Perempuan</span>
                        </label>
                      </div>
                      <p class="text-xs text-gray-500 mt-2 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Terkunci (data dari profil)
                      </p>
                    </div>

                    <!-- Agama -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Agama
                      </label>
                      <div class="relative">
                        <select 
                          v-model="formData.agama"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed appearance-none"
                          required
                          disabled
                        >
                          <option value="" disabled>Pilih Agama</option>
                          <option value="Islam">Islam</option>
                          <option value="Kristen">Kristen</option>
                          <option value="Katolik">Katolik</option>
                          <option value="Hindu">Hindu</option>
                          <option value="Buddha">Buddha</option>
                          <option value="Konghucu">Konghucu</option>
                        </select>
                        <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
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
                      <div class="relative">
                        <textarea 
                          v-model="formData.alamat"
                          rows="2"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                          placeholder="Nama jalan, nomor rumah, dusun"
                          required
                          disabled
                        ></textarea>
                        <div class="absolute top-3 right-3">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Section 4: Tujuan Pengajuan -->
                <div>         
                  <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                      4
                    </div>
                    Tujuan Pengajuan Surat
                  </h3>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Jelaskan tujuan dan keperluan surat ini
                    </label>
                    <textarea 
                      v-model="formData.keterangan"
                      rows="3"
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                      placeholder="Contoh: Untuk keperluan administrasi sekolah, pengajuan beasiswa, melamar pekerjaan, dll."
                    ></textarea>
                    <p class="text-xs text-gray-500 mt-2">
                      Isi dengan detail tujuan pengajuan surat ini.
                    </p>
                  </div>
                </div>

                <!-- Update Data CTA -->
                  <div class="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div class="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <div class="flex-1">
                        <p class="text-amber-800 font-medium">Ingin mengupdate data pribadi?</p>
                        <p class="text-amber-700 text-sm mt-1">Data pribadi dapat diupdate melalui halaman profil Anda.</p>
                      </div>
                      <router-link 
                        to="/profil" 
                        class="ml-4 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition duration-200 text-sm font-medium flex items-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Ke Profil
                      </router-link>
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
                    :disabled="isSubmitting || !selectedSuratType || isLoading"
                    :class="[
                      'px-6 py-3 rounded-lg font-medium transition duration-200 shadow-sm flex items-center',
                      isSubmitting || !selectedSuratType || isLoading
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

                <!-- opsional tergantung pilihan -->
                <!-- Section 3: Keterangan Tambahan - Hanya tampil untuk SKTM dan Penghasilan Orang Tua -->
                <div v-if="showAyahData">
                  <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                      3
                    </div>
                    Data Ayah (Untuk {{ selectedSuratType?.name }})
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
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- NIK Ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        <span class="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Nomor Induk Kependudukan (NIK) Ayah
                        </span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.nikAyah"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="16 digit NIK"
                        :required="showAdditionalData"
                        maxlength="16"
                      />
                    </div>

                    <!-- Tempat lahir ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        <span class="flex items-center">
                          Tempat Lahir Ayah
                        </span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.tempatLahirAyah"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Kota/Kabupaten"
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- Tanggal lahir ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tanggal Lahir Ayah
                      </label>
                      <input 
                        type="date" 
                        v-model="formData.tanggalLahirAyah"
                        :max="today"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- Jenis Kelamin Ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Jenis Kelamin Ayah
                      </label>
                      <div class="flex space-x-4">
                        <label class="flex items-center">
                          <input 
                            type="radio" 
                            v-model="formData.jenisKelaminAyah"
                            value="Laki-laki"
                            class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                            :required="showAdditionalData"
                          />
                          <span class="ml-2 text-gray-700">Laki-laki</span>
                        </label>
                        <label class="flex items-center">
                          <input 
                            type="radio" 
                            v-model="formData.jenisKelaminAyah"
                            value="Perempuan"
                            class="h-4 w-4 text-emerald-600 focus:ring-emerald-500"
                            :required="showAdditionalData"
                          />
                          <span class="ml-2 text-gray-700">Perempuan</span>
                        </label>
                      </div>
                    </div>

                    <!-- Agama Ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Agama Ayah
                      </label>
                      <select 
                        v-model="formData.agamaAyah"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        :required="showAdditionalData"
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
                          Pekerjaan Ayah
                        </span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.pekerjaanAyah"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Masukan Pekerjaan"
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- Kewarganegaraan Ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        <span class="flex items-center">
                          Kewarganegaraan Ayah
                        </span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.kewarganegaraanAyah"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Wni/Wna"
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- No KK Ayah -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        <span class="flex items-center">
                          No KK
                        </span>
                      </label>
                      <input 
                        type="number" 
                        v-model="formData.noKK"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Nomor Kartu Keluarga"
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- Alamat Ayah -->
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Alamat Ayah
                      </label>
                      <textarea 
                        v-model="formData.alamatAyah"
                        rows="2"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Nama jalan, nomor rumah, dusun"
                        :required="showAdditionalData"
                      ></textarea>
                    </div>

                    <!-- Dokumen Pendukung -->
                    <div class="md:col-span-2 mt-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Dokumen Pendukung (Opsional)
                      </label>
                      <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-emerald-400 transition duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                        </svg>
                        <p class="text-gray-600 mb-2">Upload dokumen pendukung</p>
                        <p class="text-xs text-gray-500">File PDF, JPG, atau PNG (max. 5MB)</p>
                        <input 
                          type="file" 
                          @change="handleFileUpload"
                          class="mt-4 mx-auto block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                      </div>
                    </div>
                  </div>
                </div>


                <!-- Section 4: Keterangan Tambahan - Hanya tampil untuk Surat pengajuan usaha -->
                <div v-if="showUsahaData">
                  <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <div class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-sm">
                      3
                    </div>
                    Data Usaha (Untuk {{ selectedSuratType?.name }})
                  </h3>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Jenis Usaha -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        <span class="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          Jenis Usaha
                        </span>
                      </label>
                      <input 
                        type="text"
                        v-model="formData.jenisUsaha"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Masukkan jenis usaha"
                        :required="showAdditionalData"
                      />
                    </div>


                    <!-- Nama Usaha -->
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        <span class="flex items-center">
                          Nama Usaha
                        </span>
                      </label>
                      <input 
                        type="text" 
                        v-model="formData.namaUsaha"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Masukan Nama Usaha"
                        :required="showAdditionalData"
                      />
                    </div>

                    <!-- Alamat usaha -->
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Alamat Usaha
                      </label>
                      <textarea 
                        v-model="formData.alamatUsaha"
                        rows="2"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
                        placeholder="Nama jalan, nomor, dusun"
                        :required="showAdditionalData"
                      ></textarea>
                    </div>

                    <!-- Dokumen Pendukung -->
                    <div class="md:col-span-2 mt-2">
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Dokumen Pendukung (Opsional)
                      </label>
                      <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-emerald-400 transition duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                        </svg>
                        <p class="text-gray-600 mb-2">Upload dokumen pendukung</p>
                        <p class="text-xs text-gray-500">File PDF, JPG, atau PNG (max. 5MB)</p>
                        <input 
                          type="file" 
                          @change="handleFileUpload"
                          class="mt-4 mx-auto block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                      </div>
                    </div>
                  </div>
                </div>

            </form>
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
import { useRouter } from 'vue-router'
import axios from '../../axios'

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
const isLoading = ref(true)

// Toast Notifications
const showSuccessToast = ref(false)
const showErrorToast = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Jenis-jenis Surat dengan mapping ke backend
const suratTypes = ref([
  {
    id: 1,
    name: 'Surat Keterangan Domisili',
    description: 'Untuk kepentingan administrasi',
    icon: HomeIcon,
    bgColor: 'bg-emerald-500',
    needsAdditionalData: false,
    type: 'domisili' // Tambahkan tipe identifikasi
  },
  {
    id: 2,
    name: 'Surat Keterangan Tidak Mampu',
    description: 'Bantuan sosial & beasiswa',
    icon: UserGroupIcon,
    bgColor: 'bg-blue-500',
    needsAdditionalData: true,
    type: 'sktm', // Tipe untuk data ayah
    needsAyahData: true // Flag khusus untuk data ayah
  },
  {
    id: 3,
    name: 'Surat Keterangan Usaha',
    description: 'Legalitas usaha mikro',
    icon: BriefcaseIcon,
    bgColor: 'bg-amber-500',
    needsAdditionalData: true,
    type: 'usaha', // Tipe khusus untuk usaha
    needsUsahaData: true // Flag khusus untuk data usaha
  },
  {
    id: 4,
    name: 'Surat Nikah',
    description: 'Persiapan pernikahan',
    icon: DocumentDuplicateIcon,
    bgColor: 'bg-pink-500',
    needsAdditionalData: false,
    type: 'nikah'
  },
  {
    id: 5,
    name: 'Surat Keterangan Penghasilan Orang Tua',
    description: 'Informasi & Usaha',
    icon: BuildingOfficeIcon,
    bgColor: 'bg-purple-500',
    needsAdditionalData: true,
    type: 'penghasilan',
    needsAyahData: true // Flag khusus untuk data ayah
  },
  {
    id: 6,
    name: 'Surat Keterangan Lainnya',
    description: 'Keperluan khusus',
    icon: DocumentDuplicateIcon,
    bgColor: 'bg-gray-500',
    needsAdditionalData: false,
    type: 'lainnya'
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
  keterangan: '',
  pendidikan: '',
  pekerjaan: '',
  kewarganegaraan: '',
  
  namaAyah: '',
  nikAyah: '',
  tempatLahirAyah: '',
  tanggalLahirAyah: '',
  jenisKelaminAyah: '',
  agamaAyah: '',
  pekerjaanAyah: '',
  kewarganegaraanAyah: '',
  alamatAyah: '',
  noKK: '',
  
  dokumenPendukung: null
})

// Toast Functions
const showToast = (type, message, duration = 3000) => {
  if (type === 'success') {
    successMessage.value = message
    showSuccessToast.value = true
    setTimeout(() => {
      showSuccessToast.value = false
    }, duration)
  } else if (type === 'error') {
    errorMessage.value = message
    showErrorToast.value = true
    setTimeout(() => {
      showErrorToast.value = false
    }, duration)
  }
}

// Computed untuk menentukan apakah perlu menampilkan data tambahan AYAH
const showAyahData = computed(() => {
  if (!selectedSuratType.value) return false
  
  const selectedType = suratTypes.value.find(
    type => type.id === selectedSuratType.value.id
  )
  
  return selectedType ? selectedType.needsAyahData : false
})

// Computed untuk menentukan apakah perlu menampilkan data USAHA
const showUsahaData = computed(() => {
  if (!selectedSuratType.value) return false
  
  const selectedType = suratTypes.value.find(
    type => type.id === selectedSuratType.value.id
  )
  
  return selectedType ? selectedType.needsUsahaData : false
})

// Computed untuk menentukan apakah perlu menampilkan data tambahan apapun
const showAdditionalData = computed(() => {
  return showAyahData.value || showUsahaData.value
})

// Fungsi untuk reset data tambahan
const resetAdditionalData = () => {
  formData.value.namaAyah = ''
  formData.value.nikAyah = ''
  formData.value.tempatLahirAyah = ''
  formData.value.tanggalLahirAyah = ''
  formData.value.jenisKelaminAyah = ''
  formData.value.agamaAyah = ''
  formData.value.pekerjaanAyah = ''
  formData.value.kewarganegaraanAyah = ''
  formData.value.alamatAyah = ''
  formData.value.noKK = ''

   // Reset data usaha
  formData.value.jenisUsaha = ''
  formData.value.namaUsaha = ''
  formData.value.alamatUsaha = ''

  formData.value.dokumenPendukung = null
}

// Computed Properties
const today = computed(() => {
  const now = new Date()
  return now.toISOString().split('T')[0]
})

// Fungsi untuk mengambil data user dari localStorage
const getToken = () => {
  return localStorage.getItem('token')
}

// Methods
const selectSuratType = (type) => {
  selectedSuratType.value = type
}

// Fungsi untuk mengambil data user dari API
const fetchUserData = async () => {
  try {
    isLoading.value = true
    
    const token = getToken()
    if (!token) {
      showToast('error', 'Token tidak ditemukan. Silakan login kembali.')
      router.push('/login')
      return
    }

    const response = await axios.get('/getUser', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    
    if (response.data && response.data.data) {
      const userData = response.data.data
      
      console.log('User data received:', userData)
      
      formData.value = {
        ...formData.value,
        nama: userData.name || userData.nama || '',
        nik: userData.nik || '',
        pekerjaan: userData.pekerjaan,
        kewarganegaraan: userData.kewarganegaraan,
        pendidikan: userData.pendidikan,
        tempatLahir: userData.tmpt_lahir || userData.tempatLahir || userData.tempat_lahir || '',
        tanggalLahir: userData.tgl_lahir ? 
          formatDate(userData.tgl_lahir) : 
          (userData.tanggalLahir ? formatDate(userData.tanggalLahir) : 
          (userData.tanggal_lahir ? formatDate(userData.tanggal_lahir) : '')),
        jenisKelamin: userData.jns_kelamin || userData.jenisKelamin || userData.jenis_kelamin || '',
        agama: userData.agama || '',
        alamat: userData.alamat || userData.address || '',
      }
    }
  } catch (error) {
    console.error('Error fetching user data:', error)
    
    if (error.response?.status === 401) {
      showToast('error', 'Sesi telah berakhir. Silakan login kembali.')
    } else {
      showToast('error', 'Gagal mengambil data profil. Silakan coba lagi.')
    }
  } finally {
    isLoading.value = false
  }
}

// Helper function untuk format tanggal
const formatDate = (dateString) => {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    return date.toISOString().split('T')[0]
  } catch (e) {
    console.error('Error formatting date:', e)
    return dateString.split('T')[0] || dateString
  }
}

// Lifecycle hook
onMounted(() => {
  fetchUserData()
})

const resetForm = () => {
  selectedSuratType.value = null
  formData.value.keterangan = ''
  resetAdditionalData()
}

const submitForm = async () => {
  if (!selectedSuratType.value) {
    showToast('error', 'Silakan pilih jenis surat terlebih dahulu')
    return
  }

  if (!formData.value.keterangan || formData.value.keterangan.trim() === '') {
    showToast('error', 'Silakan isi tujuan pengajuan surat')
    return
  }

  let dataTambahan = null;
  if (showAyahData.value) {
    const requiredFields = [
      'namaAyah', 'nikAyah', 'tempatLahirAyah', 'tanggalLahirAyah',
      'jenisKelaminAyah', 'agamaAyah', 'pekerjaanAyah', 
      'kewarganegaraanAyah', 'alamatAyah', 'noKK',
    ];
    
    const missingFields = requiredFields.filter(field => 
      !formData.value[field] || formData.value[field].toString().trim() === ''
    );
    
    if (missingFields.length > 0) {
      showToast('error', 'Silakan lengkapi semua data ayah untuk pengajuan surat ini')
      return
    }
    
    if (formData.value.nikAyah.length !== 16) {
      showToast('error', 'NIK Ayah harus 16 digit')
      return
    }
    
    dataTambahan = {
      namaAyah: formData.value.namaAyah,
      nikAyah: formData.value.nikAyah,
      tempatLahirAyah: formData.value.tempatLahirAyah,
      tanggalLahirAyah: formData.value.tanggalLahirAyah,
      jenisKelaminAyah: formData.value.jenisKelaminAyah,
      agamaAyah: formData.value.agamaAyah,
      pekerjaanAyah: formData.value.pekerjaanAyah,
      kewarganegaraanAyah: formData.value.kewarganegaraanAyah,
      alamatAyah: formData.value.alamatAyah,
      noKK: formData.value.noKK,
    };
  }

  // Logika untuk data usaha
  else if (showUsahaData.value) {
    const requiredUsahaFields = [
      'jenisUsaha', 'namaUsaha', 'alamatUsaha'
    ];
    
    const missingFields = requiredUsahaFields.filter(field => 
      !formData.value[field] || formData.value[field].toString().trim() === ''
    );
    
    if (missingFields.length > 0) {
      showToast('error', 'Silakan lengkapi semua data usaha untuk pengajuan surat ini')
      return
    }
    
    dataTambahan = {
      jenisUsaha: formData.value.jenisUsaha,
      namaUsaha: formData.value.namaUsaha,
      alamatUsaha: formData.value.alamatUsaha,
    };
  }

  isSubmitting.value = true;

  try {
    const formatDateForBackend = (dateString) => {
      if (!dateString) return null;
      try {
        const date = new Date(dateString);
        return date.toISOString();
      } catch (e) {
        console.error('Error formatting date:', e);
        return dateString;
      }
    };

    const submissionData = {
      jenis_surat: selectedSuratType.value.name,
      keperluan: formData.value.keterangan.trim(),
      data_surat: {
        nama: formData.value.nama,
        nik: formData.value.nik,
        tempat_lahir: formData.value.tempatLahir,
        tanggal_lahir: formatDateForBackend(formData.value.tanggalLahir),
        jenis_kelamin: formData.value.jenisKelamin,
        agama: formData.value.agama,
        alamat: formData.value.alamat,
        pendidikan: formData.value.pendidikan,
        pekerjaan: formData.value.pekerjaan,
        kewarganegaraan: formData.value.kewarganegaraan
      },
      ...(dataTambahan && { data_tambahan: dataTambahan })
    };

    console.log('📤 Data yang akan dikirim:', submissionData);

    const token = getToken();
    if (!token) {
      showToast('error', 'Sesi telah berakhir. Silakan login kembali.')
      router.push('/login');
      return;
    }

    const response = await axios.post('/reqSurat', submissionData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Response dari backend:', response.data);
    
    if (response.data.success) {
      showToast('success', 'Pengajuan surat berhasil dikirim!')
      
      resetForm();
      
      setTimeout(() => {
        router.push('/dashboard/warga');
      }, 1500);
      
      return;
    } else {
      throw new Error(response.data.message || 'Gagal mengajukan surat');
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
    
    let errorMsg = 'Terjadi kesalahan saat mengajukan surat.';
    
    if (error.response?.data?.message) {
      errorMsg = error.response.data.message;
    } else if (error.message) {
      errorMsg = error.message;
    }
    
    showToast('error', errorMsg);
  } finally {
    isSubmitting.value = false;
  }
};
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

  /* Smooth transition for additional data */
  .fade-enter-active, .fade-leave-active {
    transition: opacity 0.3s, transform 0.3s;
  }

  .fade-enter-from, .fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
  </style>