import { createRouter, createWebHistory } from 'vue-router'
import LoginForm from '../views/LoginForm.vue'
import RegisterForm from '../views/RegisterForm.vue'
import PasienProfile from '../views/PasienProfile.vue'
import {useUserStore} from '../stores/user.ts';
import DokterProfile from '../views/DokterProfile.vue';
import EditJadwal from "../views/EditJadwal.vue";
import LihatAntrean from "../views/LihatAntrean.vue";
import DaftarAntrean from "../views/DaftarAntrean.vue";
import AntreanTerdaftar from "../views/AntreanTerdaftar.vue";
import LihatAntreanDokter from "../views/LihatAntreanDokter.vue";

const routes = [
    { path: '/',                redirect: '/login'},
    { path: '/login',           name: 'Login',          component: LoginForm,       meta: { guest: true } },
    { path: '/register',        name: 'Register',       component: RegisterForm,    meta: { guest: true } },
    { path: '/profile',         name: 'Profile',        component: PasienProfile,   meta: { requiresAuth: true } },
    { path: '/pasien',          name: 'Pasien',         component: PasienProfile,   meta: { requiresAuth: true } },
    { path: '/dokter',          name: 'Dokter',         component: DokterProfile,   meta: { requiresAuth: true } },
    { path: '/lihat-antrean',   name: 'lihat-antrean',  component: LihatAntrean,    meta: { requiresAuth: true } },
    { path: '/lihat-antrean-d',   name: 'lihat-antrean-d',  component: LihatAntreanDokter,    meta: { requiresAuth: true } },
    { path: '/edit-jadwal',     name: 'edit-jadwal',    component: EditJadwal,      meta: { requiresAuth: true } },
    { path: '/daftar-antrean',  name: 'daftar-antrean', component: DaftarAntrean,   meta: { requiresAuth: true } },
    { path: '/antrean-terdaftar',  name: 'antrean-terdaftar', component: AntreanTerdaftar,   meta: { requiresAuth: true } },

]

const router = createRouter({
    history: createWebHistory(),
    routes
})
router.beforeEach((to, _from, next) => {
    const auth = useUserStore() // Instansiasi di dalam guard, bukan di module scope
    if (to.meta.requiresAuth && !auth.token) {
        next('/login')
    } else {
        next()
    }
})

export default router