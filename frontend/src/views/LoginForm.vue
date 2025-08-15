<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <img src="/src/assets/logoApp.png" alt="Habb Dental Clinic">
    </div>
  </nav>

  <div class="split-login">

    <div class="split-left">
      <form @submit.prevent="submit" class="login-form">
        <h3>Welcome!</h3>
        <h2>Masuk</h2>
        <p>Masuk untuk mulai mengantre.</p>
        <div>
          <label>Email:</label>
          <input v-model="email" type="email" required />
        </div>
        <div>
          <label>Password:</label>
          <input v-model="password" type="password" required />
        </div>
        <button type="submit">Login</button>
        <div v-if="userStore.error" style="color: red">{{ userStore.error }}</div>
        Belum punya akun? <router-link to="/register">Register</router-link>
      </form>
    </div>
    <div class="split-right">
      <img
          src="/src/assets/logo.png"
          alt="App logo"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../stores/user.ts'
import { useRouter } from 'vue-router'
import { getMessaging, getToken } from "firebase/messaging"
import { useNotificationStore } from "../stores/notif.ts"

const router = useRouter()

const email = ref('')
const password = ref('')
const userStore = useUserStore()
const notificationStore = useNotificationStore()

const submit = async () => {
  try {
    const success = await userStore.login(email.value, password.value)
    if (success && userStore.user) {
      let fcmToken = ''
      try {
        const messaging = getMessaging()
        fcmToken = await getToken(messaging, { vapidKey: 'BD_yzxjkQmtJbzdzCUvdxUCvWiJ09cWvjunNPYinsTGdAz1JxoOTbyom_W5GRVH-sMZFquCltP39PhspUjmhKos' })
      } catch (e) {
        console.error('Gagal ambil FCM token:', e)
      }

      if (fcmToken) {
        try {
          await notificationStore.sendNotification({
            fcmToken,
            title: 'Selamat datang!',
            body: 'Login berhasil.'
          })
        } catch (e) {
          console.error('Gagal kirim notifikasi:', e)
        }
      }
      const role = userStore.user.role
      if (role === 'Pasien') {
        router.push('/pasien')
      } else if (role === 'Dokter') {
        router.push('/dokter')
      } else {
        router.push('/profile')
      }
    }
  } catch (e) {
    console.error('Login gagal:', e)
    alert('Login gagal, silakan cek email/password')
  }
}

</script>