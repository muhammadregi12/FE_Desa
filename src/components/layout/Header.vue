<template>
  <header class="backdrop-blur-lg bg-gradient-to-r from-emerald-700 via-green-700 to-teal-700 shadow-2xl z-50 relative overflow-hidden border-b border-emerald-400/30">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
      <div class="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
    </div>

    <div class="relative z-10">
      <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <!-- Mobile Top Row -->
        <div class="flex items-center justify-between mb-2 sm:mb-0">
          <!-- Logo & Brand (Mobile) -->
          <div class="flex items-center space-x-3">
            <!-- Logo Desa -->
            <div class="relative w-10 h-10 sm:w-12 sm:h-12">
              <div class="absolute inset-0 animate-ping-slow rounded-full bg-emerald-400 opacity-30 blur-sm"></div>
              <div class="relative z-10 w-full h-full bg-gradient-to-tr from-emerald-500 to-green-600 p-2 rounded-full shadow-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 sm:h-7 sm:w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
            </div>

            <!-- Judul Aplikasi -->
            <div class="flex flex-col">
              <h1 class="text-lg sm:text-2xl font-bold bg-gradient-to-r from-white via-emerald-300 to-green-400 text-transparent bg-clip-text tracking-tight">
                SIDESA
              </h1>
              <p class="text-xs text-emerald-200 hidden sm:block">Sistem Digital Pelayanan Desa</p>
            </div>
          </div>

          <!-- Mobile Menu Button dengan Icon Logout -->
          <div class="flex items-center space-x-2">
            <!-- Tombol Logout Mobile -->
            <button 
              @click="handleLogout"
              class="sm:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition duration-200 text-white"
              title="Keluar"
              :disabled="isLoggingOut"
            >
              <ArrowRightOnRectangleIcon class="h-5 w-5" />
            </button>
            
            <!-- Menu Button -->
            <button 
              @click="toggleMobileMenu" 
              class="sm:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition duration-200"
              aria-label="Toggle menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Desktop Row -->
        <div class="hidden sm:flex items-center justify-between">
          <!-- Navigasi Utama -->
          <nav class="flex items-center space-x-1">
            <router-link 
              v-for="nav in navigation" 
              :key="nav.name"
              :to="nav.to"
              class="px-4 py-2 rounded-lg text-sm font-medium transition duration-200 flex items-center"
              :class="[
                $route.path === nav.to 
                  ? 'bg-white/20 text-white shadow-inner' 
                  : 'text-emerald-100 hover:bg-white/10 hover:text-white'
              ]"
            >
              <component :is="nav.icon" class="h-4 w-4 mr-2" />
              {{ nav.name }}
            </router-link>
          </nav>

          <!-- Info Waktu & User -->
          <div class="flex items-center space-x-4">
            <!-- Waktu & Tanggal -->
            <div class="flex items-center space-x-4">
              <div class="hidden lg:flex flex-col items-end">
                <div class="flex items-center space-x-2 text-emerald-100">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span class="text-sm font-medium">{{ currentDate }}</span>
                </div>
                <div class="flex items-center space-x-2 text-emerald-100 mt-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span class="text-sm font-medium">{{ currentTime }}</span>
                </div>
              </div>
              
              <!-- Divider -->
              <div class="hidden lg:block h-8 w-px bg-emerald-400/30"></div>
            </div>

            <!-- Tombol Logout Desktop (selain dropdown) -->
            <button 
              @click="handleLogout"
              class="hidden lg:flex items-center px-3 py-2 text-sm text-emerald-100 hover:text-white hover:bg-white/10 rounded-lg transition duration-200"
              title="Keluar dari akun"
              :disabled="isLoggingOut"
            >
              <ArrowRightOnRectangleIcon class="h-5 w-5 mr-2" />
              <span class="font-medium">{{ isLoggingOut ? 'Memproses...' : 'Keluar' }}</span>
            </button>

            <!-- User Profile -->
            <div class="relative">
              <button 
                @click="toggleUserMenu"
                class="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/10 transition duration-200"
                aria-label="User menu"
              >
                <div class="w-9 h-9 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold shadow-lg">
                  {{ userInitials }}
                </div>
                <div class="hidden lg:flex flex-col items-start">
                  <span class="text-sm font-semibold text-white">{{ userName }}</span>
                  <span class="text-xs text-emerald-200">{{ formattedRole }}</span>
                </div>
                <ChevronDownIcon class="h-5 w-5 text-emerald-200 hidden lg:block" />
              </button>
              
              <!-- User Dropdown Menu -->
              <div 
                v-if="showUserMenu" 
                class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50"
                v-click-outside="closeUserMenu"
              >
                <div class="px-4 py-3 border-b border-gray-100">
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold">
                      {{ userInitials }}
                    </div>
                    <div>
                      <p class="font-semibold text-gray-800">{{ userName }}</p>
                      <p class="text-xs text-gray-500">{{ formattedRole }}</p>
                    </div>
                  </div>
                </div>
                
                <div class="py-2">
                  <router-link 
                    v-for="item in userMenu" 
                    :key="item.name"
                    :to="item.to"
                    class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition duration-150"
                    @click="closeUserMenu"
                  >
                    <component :is="item.icon" class="h-4 w-4 mr-3" />
                    {{ item.name }}
                  </router-link>
                </div>
                
                <div class="border-t border-gray-100 pt-2">
                  <button 
                    @click="handleLogout"
                    class="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition duration-150"
                    :disabled="isLoggingOut"
                  >
                    <ArrowRightOnRectangleIcon class="h-4 w-4 mr-3" />
                    {{ isLoggingOut ? 'Memproses...' : 'Keluar dari Akun' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div 
          v-if="mobileMenuOpen" 
          class="sm:hidden mt-4 pb-4 border-t border-emerald-400/30 pt-4"
        >
          <!-- Mobile Navigation -->
          <nav class="space-y-2 mb-4">
            <router-link 
              v-for="nav in navigation" 
              :key="nav.name"
              :to="nav.to"
              class="flex items-center px-4 py-3 rounded-lg text-sm font-medium transition duration-200"
              :class="[
                $route.path === nav.to 
                  ? 'bg-white/20 text-white' 
                  : 'text-emerald-100 hover:bg-white/10'
              ]"
              @click="mobileMenuOpen = false"
            >
              <component :is="nav.icon" class="h-5 w-5 mr-3" />
              {{ nav.name }}
            </router-link>
          </nav>

          <!-- Mobile Time & Date -->
          <div class="bg-white/10 rounded-lg p-4 mb-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span class="text-sm text-white">{{ currentDate }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="text-sm text-white">{{ currentTime }}</span>
              </div>
            </div>
          </div>
          
          <!-- User Info Mobile -->
          <div class="flex items-center p-3 bg-white/10 rounded-lg mb-4">
            <div class="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold mr-3">
              {{ userInitials }}
            </div>
            <div>
              <p class="text-white font-medium">{{ userName }}</p>
              <p class="text-xs text-emerald-200">{{ formattedRole }}</p>
            </div>
          </div>
          
          <!-- Tombol Logout Mobile (besar) -->
          <button 
            @click="handleLogout"
            class="w-full flex items-center justify-center px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition duration-200 font-medium"
            :disabled="isLoggingOut"
          >
            <ArrowRightOnRectangleIcon class="h-5 w-5 mr-2" />
            {{ isLoggingOut ? 'Memproses...' : 'Keluar dari Akun' }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../axios'
import { 
  HomeIcon,
  DocumentTextIcon,
  ArchiveBoxIcon,
  ChartBarIcon,
  CogIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  InformationCircleIcon,
  ArrowRightOnRectangleIcon,
  ChevronDownIcon,
  DocumentCheckIcon,
  UsersIcon,
  ClipboardDocumentListIcon
} from '@heroicons/vue/24/outline'

// Direktif untuk click outside
const vClickOutside = {
  beforeMount: (el, binding) => {
    el.clickOutsideEvent = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted: (el) => {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}

const router = useRouter()

// Reactive data
const currentTime = ref('')
const currentDate = ref('')
const mobileMenuOpen = ref(false)
const showUserMenu = ref(false)
const isLoggingOut = ref(false)

// User data dari localStorage
const userData = computed(() => {
  try {
    const data = localStorage.getItem('user')
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error('Error parsing user data:', error)
    return null
  }
})

// Computed properties
const userName = computed(() => {
  return userData.value?.name
})

const userRole = computed(() => {
  return userData.value?.role || 'warga'
})

const formattedRole = computed(() => {
  const roleMap = {
    'admin': 'Administrator',
    'staff': 'Staff Desa',
    'warga': 'Warga Desa',
  }
  return roleMap[userRole.value] || userRole.value
})

const userInitials = computed(() => {
  if (!userName.value) return 'U'
  const names = userName.value.split(' ')
  if (names.length === 1) return names[0].charAt(0).toUpperCase()
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase()
})

// Navigation berdasarkan role
const navigation = computed(() => {
  const baseRoutes = [
    { 
      name: 'Dashboard', 
      to: getDashboardRoute(),
      icon: HomeIcon 
    },
    { 
      name: 'Profil', 
      to: '/profil',
      icon: UserCircleIcon 
    }
  ]

  // Routes khusus admin
  if (userRole.value === 'admin') {
    return [
      ...baseRoutes,
      { 
        name: 'Proses Surat', 
        to: '/proses/surat',
        icon: DocumentCheckIcon 
      },
      
      { 
        name: 'Laporan', 
        to: '/laporan',
        icon: ChartBarIcon 
      },
      
    ]
  }

  // Routes khusus warga
  if (userRole.value === 'warga') {
    return [
      ...baseRoutes,
      { 
        name: 'Pengajuan', 
        to: '/pengajuan',
        icon: DocumentTextIcon 
      },
      
    ]
  }

  return baseRoutes
})

// User menu items (sama untuk semua role)
const userMenu = ref([
  { name: 'Profil Saya', to: '/profil', icon: UserCircleIcon },
])

// Methods
const getDashboardRoute = () => {
  switch(userRole.value) {
    case 'admin':
      return '/dashboard/admin'
    case 'staff':
      return '/dashboard/staff'
    case 'warga':
      return '/dashboard/warga'
    default:
      return '/dashboard'
  }
}

const updateTime = () => {
  const now = new Date()
  const hours = now.getHours().toString().padStart(2, '0')
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const seconds = now.getSeconds().toString().padStart(2, '0')
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }

  currentTime.value = `${hours}:${minutes}:${seconds}`
  currentDate.value = now.toLocaleDateString('id-ID', options)
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const closeUserMenu = () => {
  showUserMenu.value = false
}

const handleLogout = async () => {
  if (!confirm('Apakah Anda yakin ingin keluar dari akun?')) return

  isLoggingOut.value = true

  try {
    const token = localStorage.getItem('token')

    await api.post('/logout', {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    // Bersihkan localStorage
    localStorage.removeItem('user')
    localStorage.removeItem('token')

    alert('Anda telah berhasil logout')
    router.push('/login')

  } catch (error) {
    console.error('Logout error:', error)

    // Tetap logout di client (force logout)
    localStorage.removeItem('user')
    localStorage.removeItem('token')

    alert('Sesi Anda telah berakhir, silakan login kembali')
    router.push('/login')

  } finally {
    isLoggingOut.value = false
  }
}


// Watch untuk perubahan route
watch(
  () => router.currentRoute.value.path,
  () => {
    mobileMenuOpen.value = false
    showUserMenu.value = false
  }
)

// Lifecycle hooks
onMounted(() => {
  // Validasi user data
  if (!userData.value) {
    console.warn('User data not found in localStorage')
  }
  
  // Update waktu
  updateTime()
  setInterval(updateTime, 1000)
})
</script>

<style scoped>
/* Animations */
@keyframes ping-slow {
  0% {
    transform: scale(0.8);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}
.animate-ping-slow {
  animation: ping-slow 2s ease-out infinite;
}

/* Smooth transitions */
.router-link-active {
  position: relative;
}
.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(to right, #10b981, #34d399);
  border-radius: 1px;
}

/* Disabled state */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Responsive improvements */
@media (max-width: 640px) {
  .text-gradient {
    background: linear-gradient(to right, white, #a7f3d0);
    -webkit-background-clip: text;
    background-clip: text;
  }
}
</style>