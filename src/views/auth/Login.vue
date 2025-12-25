<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-cyan-100 flex items-center justify-center p-4">
    <!-- Dekorasi latar belakang -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Lingkaran dekoratif -->
      <div class="absolute top-10 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div class="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
    </div>

    <!-- Kartu Form -->
    <div class="relative w-full max-w-md rounded-2xl bg-white/90 backdrop-blur-sm text-slate-800 shadow-2xl p-8 animate-fade-in border border-green-100/50 hover:shadow-green-200/50 transition-all duration-500">
      <!-- Header dengan ikon desa -->
      <div class="flex flex-col items-center mb-6">
        <!-- Ikon desa dengan efek natural -->
        <div class="relative mb-4">
          <div class="absolute inset-0 rounded-full border-[3px] border-emerald-300 opacity-60 animate-spin-slow blur-sm"></div>
          <div class="absolute inset-0 rounded-full bg-emerald-400 opacity-20 blur-md animate-ping-slow"></div>
          <div class="relative z-10 w-20 h-20 bg-gradient-to-tr from-emerald-500 to-green-600 p-4 rounded-full shadow-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </div>

        <!-- Judul aplikasi -->
        <h1 class="text-3xl font-bold text-gray-800 text-center">
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600">SIDESA</span>
        </h1>
        <p class="text-center text-green-700 font-medium mt-1">Sistem Digital Pelayanan Desa</p>
        <p class="text-center text-sm text-slate-600 mt-2">Masuk untuk mengajukan surat secara online</p>
      </div>

      <!-- Form Login -->
      <form @submit.prevent="login" class="space-y-6 mt-8">
        <!-- Email -->
        <div>
          <label class="text-sm font-medium text-slate-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Alamat Email
          </label>
          <input
            ref="emailInput"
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
            placeholder="Masukkan kata sandi"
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

        <!-- Lupa Password -->
        <div class="text-right">
          <router-link to="/forgot-password" class="text-sm text-emerald-600 hover:text-emerald-800 font-medium transition duration-200">
            Lupa kata sandi?
          </router-link>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-emerald-200 flex items-center justify-center group"
        >
          <span v-if="!isLoading" class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Masuk ke Sistem
          </span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Memproses...
          </span>
        </button>

        <!-- Error Message -->
        <div v-if="error" class="p-3 bg-red-50 border border-red-200 text-sm rounded-md text-red-600 animate-shake flex items-start">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{{ error }}</span>
        </div>
      </form>

      <!-- Info Jenis Surat -->
      <div class="mt-8 pt-6 border-t border-slate-200">
        <p class="text-sm font-medium text-slate-700 mb-3 text-center">Ajukan berbagai jenis surat:</p>
        <div class="grid grid-cols-2 gap-2">
          <div class="flex items-center text-xs bg-emerald-50 p-2 rounded-lg">
            <div class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span class="text-slate-700">Surat Keterangan</span>
          </div>
          <div class="flex items-center text-xs bg-blue-50 p-2 rounded-lg">
            <div class="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span class="text-slate-700">Surat Domisili</span>
          </div>
          <div class="flex items-center text-xs bg-amber-50 p-2 rounded-lg">
            <div class="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span class="text-slate-700">Surat Nikah</span>
          </div>
          <div class="flex items-center text-xs bg-teal-50 p-2 rounded-lg">
            <div class="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span class="text-slate-700">Surat Usaha</span>
          </div>
        </div>
      </div>

      <!-- Register Link -->
      <div class="mt-8 text-center text-sm text-slate-600">
        <p>Belum punya akun? 
          <router-link to="/register" class="font-semibold text-emerald-600 hover:text-emerald-800 underline transition duration-200">
            Daftar sebagai warga
          </router-link>
        </p>
        <p class="mt-1 text-xs text-slate-500">Gratis dan proses cepat untuk pelayanan desa terbaik</p>
      </div>

      <!-- Footer -->
      <div class="mt-6 pt-4 border-t border-slate-200 text-center text-xs text-slate-500">
        <p>© 2023 SIDESA - Sistem Pelayanan Surat Desa Digital</p>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../../axios'

export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: '',
      showPassword: false,
      isLoading: false,
      error: ''
    }
  },
  methods: {
    async login() {
      // Validasi input
      if (!this.email || !this.password) {
        this.error = 'Harap masukkan email dan password'
        return
      }

      // Validasi format email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.email)) {
        this.error = 'Format email tidak valid'
        return
      }

      this.isLoading = true
      this.error = ''

      try {
        const response = await api.post('/login', {
          email: this.email,
          password: this.password
        })

        console.log('Response from backend:', response.data)

        // Cek jika login berhasil
        if (response.data.message === "Login Berhasil" || response.data.token) {
          // Simpan token dan data user
          const token = response.data.token
          const user = response.data.user || {}
          
          localStorage.setItem('token', token)
          localStorage.setItem('user', JSON.stringify(user))
          
          console.log('User data saved:', user)
          console.log('User role:', user.role)
          
          // Redirect berdasarkan role
          if (user && user.role) {
            this.redirectBasedOnRole(user.role)
          } else {
            console.error('Role tidak ditemukan')
            this.error = 'Data user tidak lengkap'
          }
        } else {
          this.error = response.data.message || 'Login gagal'
        }

      } catch (err) {
        console.error('Login error:', err)
        
        if (err.response) {
          if (err.response.data && err.response.data.message) {
            this.error = err.response.data.message
          } else {
            switch (err.response.status) {
              case 401:
              case 400:
                this.error = 'Email atau password salah'
                break
              case 404:
                this.error = 'Endpoint tidak ditemukan'
                break
              case 500:
                this.error = 'Terjadi kesalahan pada server'
                break
              default:
                this.error = 'Login gagal'
            }
          }
        } else if (err.request) {
          this.error = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
        } else {
          this.error = 'Terjadi kesalahan: ' + err.message
        }
      } finally {
        this.isLoading = false
      }
    },

    redirectBasedOnRole(role) {
      console.log('Redirecting with role:', role)
      
      // Mapping role ke dashboard yang sesuai
      const roleRoutes = {
        'admin': '/dashboard/admin',
        'staff': '/dashboard/staff',
        'warga': '/dashboard/warga'
      }
      
      const route = roleRoutes[role.toLowerCase()] || '/dashboard'
      console.log('Redirect to:', route)
      
      // Gunakan replace agar tidak bisa kembali ke login dengan back button
      this.$router.replace(route)
        .then(() => {
          console.log('Redirect successful to:', route)
          // Optional: reload untuk memastikan komponen ter-render dengan data baru
          window.location.reload()
        })
        .catch(error => {
          console.error('Router redirect error:', error)
          // Fallback ke window.location
          window.location.href = route
        })
    }
  },

  mounted() {
    // Cek jika user sudah login
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData)
        console.log('User already logged in:', user)
        
        // Redirect ke dashboard sesuai role
        if (user && user.role) {
          const roleRoutes = {
            'admin': '/dashboard/admin',
            'staff': '/dashboard/staff',
            'warga': '/dashboard/warga'
          }
          
          const targetRoute = roleRoutes[user.role.toLowerCase()] || '/dashboard'
          
          // Cek jika sudah di halaman yang benar
          const currentPath = this.$route.path
          if (!currentPath.startsWith(targetRoute)) {
            console.log('Redirecting already logged in user to:', targetRoute)
            this.$router.replace(targetRoute)
          }
        } else {
          // Jika tidak ada role, redirect ke dashboard umum
          this.$router.replace('/dashboard')
        }
      } catch (error) {
        console.error('Error parsing user data:', error)
        // Clear invalid data
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }

    // Auto-focus pada input email
    this.$nextTick(() => {
      this.$refs.emailInput?.focus()
    })
  }
}
</script>

<style>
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

/* Efek khusus untuk tema desa */
.glow-text {
  text-shadow: 0 0 10px rgba(16, 185, 129, 0.3);
}
</style>