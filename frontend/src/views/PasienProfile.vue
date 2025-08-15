
<template>

  <NavBar />

  <AntreanBox />

</template>

<script setup lang="ts">
import { onMounted } from 'vue'
// import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/user'
import { useAntreanStore } from '../stores/antrean'
import router from '../router'
import AntreanBox from '../components/AntreanBox.vue'
import { getMessaging, deleteToken } from "firebase/messaging";
import NavBar from "../components/NavBar.vue";

const messaging = getMessaging();
const userStore = useUserStore()
const antreanStore = useAntreanStore()
// const { user } = storeToRefs(userStore)

onMounted(async () => {
  await Promise.all([
    userStore.fetchCurrentUser(),
    antreanStore.fetchAntrean()
  ])
})

const logout = () => {
  deleteToken(messaging);
  userStore.logout()
  router.push('/')
}
</script>