<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-cyan-100 flex items-center justify-center p-4">
    <!-- Dekorasi latar belakang -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Lingkaran dekoratif -->
      <div class="absolute top-10 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div class="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
    </div>

    <!-- Kartu Form Registrasi -->
    <div class="relative w-full max-w-md rounded-2xl bg-white/90 backdrop-blur-sm text-slate-800 shadow-2xl p-8 animate-fade-in border border-green-100/50 hover:shadow-green-200/50 transition-all duration-500">
      
      <!-- Header dengan ikon desa -->
      <div class="flex flex-col items-center mb-6">
        <!-- Tombol Back -->
        <div class="self-start mb-4">
          <router-link to="/" class="inline-flex items-center text-sm text-emerald-600 hover:text-emerald-800 font-medium transition duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Beranda
          </router-link>
        </div>

        <!-- Ikon desa dengan efek natural -->
        <div class="relative mb-4">
          <div class="absolute inset-0 rounded-full border-[3px] border-emerald-300 opacity-60 animate-spin-slow blur-sm"></div>
          <div class="absolute inset-0 rounded-full bg-emerald-400 opacity-20 blur-md animate-ping-slow"></div>
          <div class="relative z-10 w-20 h-20 bg-gradient-to-tr from-emerald-500 to-green-600 p-4 rounded-full shadow-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
        </div>

        <!-- Judul aplikasi -->
        <h1 class="text-3xl font-bold text-gray-800 text-center">
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600">SIDESA</span>
        </h1>
        <p class="text-center text-green-700 font-medium mt-1">Sistem Digital Pelayanan Desa</p>
        <p class="text-center text-sm text-slate-600 mt-2">Daftar untuk mengajukan surat secara online</p>
      </div>

      <!-- Form Registrasi -->
      <form @submit.prevent="register" class="space-y-5 mt-6">
        <!-- Nama Lengkap -->
        <div>
          <label class="text-sm font-medium text-slate-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Nama Lengkap
          </label>
          <input
            v-model="name"
            type="text"
            required
            class="w-full mt-1 px-4 py-3 rounded-lg bg-white/80 text-slate-800 placeholder-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-300 transition duration-200"
            placeholder="Masukkan nama lengkap sesuai KTP"
          />
        </div>

        

        <!-- Email -->
        <div>
          <label class="text-sm font-medium text-slate-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Alamat Email
          </label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full mt-1 px-4 py-3 rounded-lg bg-white/80 text-slate-800 placeholder-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-300 transition duration-200"
            placeholder="nama@emailanda.com"
          />
        </div>


        <!-- Password -->
        <div class="relative">
          <label class="text-sm font-medium text-slate-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Kata Sandi
          </label>
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            class="w-full mt-1 px-4 py-3 rounded-lg bg-white/80 text-slate-800 placeholder-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-300 transition duration-200 pr-10"
            placeholder="Minimal 8 karakter"
          />
          <button
            type="button"
            class="absolute top-9 right-3 text-emerald-500 hover:text-emerald-700 transition"
            @click="showPassword = !showPassword"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                :d="showPassword 
                  ? 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l3.59 3.59M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M21 21' 
                  : 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
          </button>
        </div>

        <!-- Konfirmasi Password -->
        <div class="relative">
          <label class="text-sm font-medium text-slate-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Konfirmasi Kata Sandi
          </label>
          <input
            v-model="password_confirmation"
            :type="showPasswordConfirm ? 'text' : 'password'"
            required
            class="w-full mt-1 px-4 py-3 rounded-lg bg-white/80 text-slate-800 placeholder-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-300 transition duration-200 pr-10"
            placeholder="Ketik ulang kata sandi"
          />
          <button
            type="button"
            class="absolute top-9 right-3 text-emerald-500 hover:text-emerald-700 transition"
            @click="showPasswordConfirm = !showPasswordConfirm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                :d="showPasswordConfirm 
                  ? 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l3.59 3.59M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M21 21' 
                  : 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
          </button>
        </div>

        <!-- Syarat dan Ketentuan -->
        <div class="flex items-start mt-2">
          <input
            v-model="terms"
            type="checkbox"
            required
            class="mt-1 mr-2 text-emerald-600 focus:ring-emerald-400 rounded"
            id="terms"
          />
          <label for="terms" class="text-xs text-slate-600">
            Saya menyetujui
            <router-link to="/terms" class="text-emerald-600 hover:text-emerald-800 font-medium">
              Syarat dan Ketentuan
            </router-link>
            serta
            <router-link to="/privacy" class="text-emerald-600 hover:text-emerald-800 font-medium">
              Kebijakan Privasi
            </router-link>
            penggunaan sistem pelayanan surat desa ini
          </label>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-emerald-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center group"
        >
          <span v-if="!isLoading" class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Daftar sebagai Warga
          </span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Mendaftarkan Akun...
          </span>
        </button>

        <!-- Error Message -->
        <div v-if="error" class="p-3 bg-red-50 border border-red-200 text-sm rounded-md text-red-600 animate-shake flex items-start">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{{ error }}</span>
        </div>

        <!-- Success Message -->
        <div v-if="success" class="p-3 bg-emerald-50 border border-emerald-200 text-sm rounded-md text-emerald-600 flex items-start">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{{ success }}</span>
        </div>
      </form>

      <!-- Info Keuntungan -->
      <div class="mt-8 pt-6 border-t border-slate-200">
        <p class="text-sm font-medium text-slate-700 mb-3 text-center">Keuntungan Mendaftar:</p>
        <div class="space-y-2">
          <div class="flex items-center text-sm">
            <div class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span class="text-slate-700">Ajukan surat kapan saja, 24/7</span>
          </div>
          <div class="flex items-center text-sm">
            <div class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span class="text-slate-700">Pantau status pengajuan secara real-time</span>
          </div>
          <div class="flex items-center text-sm">
            <div class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span class="text-slate-700">Download surat digital yang sudah selesai</span>
          </div>
        </div>
      </div>

      <!-- Login Link -->
      <div class="mt-8 text-center text-sm text-slate-600">
        <p>Sudah punya akun? 
          <router-link to="/login" class="font-semibold text-emerald-600 hover:text-emerald-800 underline transition duration-200">
            Masuk ke akun Anda
          </router-link>
        </p>
      </div>

      <!-- Footer -->
      <div class="mt-6 pt-4 border-t border-slate-200 text-center text-xs text-slate-500">
        <p>© 2023 SIDESA - Sistem Pelayanan Surat Desa Digital</p>
        <p class="mt-1">Untuk informasi lebih lanjut: (021) 1234-5678 | info@sidesa.desa.id</p>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../../axios.js'

export default {
  name: 'RegisterPage',

  data() {
    return {
      name: '',
      phone: '',
      email: '',
      address: '',
      password: '',
      password_confirmation: '',
      terms: false,
      showPassword: false,
      showPasswordConfirm: false,
      isLoading: false,
      error: '',
      success: ''
    }
  },

  methods: {
    async register() {
      // Reset pesan error & success
      this.error = ''
      this.success = ''

      // Validasi password
      if (this.password !== this.password_confirmation) {
        this.error = 'Konfirmasi kata sandi tidak sesuai'
        return
      }

      if (this.password.length < 8) {
        this.error = 'Kata sandi minimal 8 karakter'
        return
      }

      // Validasi centang syarat & ketentuan
      if (!this.terms) {
        this.error = 'Harap setujui syarat dan ketentuan'
        return
      }

      this.isLoading = true

      try {
        // ⬇️ Kirim data ke API Express via axios instance
        const response = await api.post('/register', {
          name: this.name,
          email: this.email,
          password: this.password
        })

        // Pesan sukses dari API
        this.success = response.data.message || 'Registrasi berhasil!'

        // Simpan token & user (jika kamu pakai nanti untuk auto login)
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))

        // Redirect ke login setelah berhasil
        setTimeout(() => {
          this.$router.push('/login')
        }, 2000)

      } catch (error) {
        // Tangani error dari API
        this.error = error.response?.data?.message || 'Terjadi kesalahan server'
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>


<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 0.8s ease-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}
.animate-shake {
  animation: shake 0.4s ease-in-out;
}

@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}
.animate-ping-slow {
  animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}
</style>