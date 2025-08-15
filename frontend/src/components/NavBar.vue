<script setup lang="ts">
import {deleteToken} from "firebase/messaging";
import router from "../router";
import {messaging} from "../firebase.ts";
import {useUserStore} from "../stores/user.ts";

const userStore = useUserStore()

const logout = () => {
  deleteToken(messaging);
  userStore.logout()
  router.push('/')
}
</script>

<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <img src="/src/assets/logoApp.png" alt="Habb Dental Clinic">
    </div>
    <div class="navbar-links">
      <a href="#">
        <img src="/src/assets/notif.png" alt="Notifikasi">
      </a>
      <a href="#">
        <img @click="logout" src="/src/assets/user.png" alt="User">
      </a>
    </div>
  </nav>
  <div class="dash-logo">
    <img
        src="/src/assets/dashLogo.png"
        alt="App logo"
    />
  </div>
</template>

<style scoped>

</style>