import { createWebHistory, createRouter } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/auth/Login.vue'
import Register from '../views/auth/Register.vue'
import DashboardWarga from '../views/master/DashboardWarga.vue'
import DashboardAdmin from '../views/master/DashboardAdmin.vue'
import Pengajuan from '../views/master/Pengajuan.vue'
import ProsesSurat from '../views/master/ProsesSurat.vue'
import AccSurat from '../views/master/AccSurat.vue'
import Laporan from '../views/master/Laporan.vue'
import Profil from '../views/master/Profil.vue'

const routes = [
  { 
    path: '/', 
    component: Home,
  },
  { 
    path: '/login', 
    component: Login,
  },
  { 
    path: '/register', 
    component: Register,
  },

  // DASHBOARD BERDASARKAN ROLE
  { 
    path: '/dashboard/warga', 
    component: DashboardWarga, 
    meta: {
      requiresAuth: true,
      allowedRoles: ['warga']
    } 
  },
  { 
    path: '/dashboard/admin', 
    component: DashboardAdmin, 
    meta: {
      requiresAuth: true,
      allowedRoles: ['admin']
    } 
  },

  // HANYA WARGA YANG BISA AKSES PENGAJUAN
  { 
    path: '/pengajuan',
    component: Pengajuan,
    meta: {
      requiresAuth: true,
      allowedRoles: ['warga']
    }
  },

  // HANYA ADMIN YANG BISA AKSES PROSES SURAT
  { 
    path: '/proses/surat', 
    component: ProsesSurat,
    meta: {
      requiresAuth: true,
      allowedRoles: ['admin']
    }
  },

  // HANYA ADMIN YANG BISA AKSES ACC SURAT
  { 
    path: '/acc/surat', 
    component: AccSurat,
    meta: {
      requiresAuth: true,
      allowedRoles: ['admin']
    }
  },

  // HANYA ADMIN YANG BISA AKSES LAPORAN
  { 
    path: '/laporan', 
    component: Laporan,
    meta: {
      requiresAuth: true,
      allowedRoles: ['admin']
    }
  },

  // PROFIL BISA DIAKSES SEMUA USER YANG LOGIN
  { 
    path: '/profil', 
    component: Profil,
    meta: { requiresAuth: true }
  },

  // FALLBACK ROUTE
  { 
    path: '/:pathMatch(.*)*', 
    redirect: '/dashboard/warga'
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Helper function untuk mendapatkan user data dari localStorage
const getUserFromStorage = () => {
  try {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  } catch (error) {
    console.error('Error parsing user from localStorage:', error)
    return null
  }
}

// Navigation Guard yang lebih robust
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const user = getUserFromStorage()

  console.log('🔐 Navigation Guard Check:')
  console.log('- To:', to.path)
  console.log('- Meta:', to.meta)
  console.log('- Token exists:', !!token)
  console.log('- User role:', user?.role)

  // Halaman yang memerlukan auth
  if (to.meta.requiresAuth) {
    // Cek jika user belum login
    if (!token || !user) {
      console.log('❌ No token/user, redirecting to login')
      next('/login')
      return
    }

    // Cek jika route memiliki allowedRoles
    if (to.meta.allowedRoles) {
      const userRole = user.role
      
      // Cek jika role user tidak diizinkan
      if (!to.meta.allowedRoles.includes(userRole)) {
        console.log(`🚫 Role ${userRole} not allowed for ${to.path}`)
        
        // Redirect ke dashboard sesuai role
        switch(userRole) {
          case 'admin':
            next('/dashboard/admin')
            break
          case 'warga':
            next('/dashboard/warga')
            break
          default:
            next('/login')
        }
        return
      }
    }
    
    // Jika semua cek lolos, lanjutkan
    console.log('✅ Access granted')
    next()
  }
  
  // Halaman untuk guest (hanya bisa diakses jika belum login)
  else if (to.meta.requiresGuest) {
    if (token && user) {
      console.log('⚠️ Already logged in, redirecting to dashboard')
      
      // Redirect ke dashboard sesuai role
      switch(user.role) {
        case 'admin':
          next('/dashboard/admin')
          break
        case 'warga':
          next('/dashboard/warga')
          break
        default:
          next('/')
      }
      return
    }
    
    console.log('✅ Guest access granted')
    next()
  }
  
  // Halaman tanpa proteksi (public)
  else {
    console.log('🌐 Public route')
    next()
  }
})

export default router