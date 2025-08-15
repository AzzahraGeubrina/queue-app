<template>
  <NavBar />
  <div class="split-dash">

    <div class="split-left-d">
      <p><b>Lihat Antrean</b></p>
<!--      <p>Lihat antrean hari ini</p>-->
      <img
          src="/src/assets/lihat.png"
          alt="App logo"
      />
      <router-link to="/lihat-antrean-d">
        <button>Lihat</button>
      </router-link>
    </div>
    <div class="split-right-d">
      <p><b>Edit Jadwal</b></p>
<!--      <p>Anda belum mendaftar hari ini</p>-->
      <img
          src="/src/assets/daftar.png"
          alt="App logo"
      />
      <router-link to="/edit-jadwal">
        <button>Edit</button>
      </router-link>
    </div>
  </div>
<!--  <div v-if="user">-->
<!--    <h2>Dokter Profile {{ user.nama }}</h2>-->
<!--    <p><b>Email:</b> {{ user.email }}</p>-->
<!--    <p><b>Phone:</b> {{ user.phone }}</p>-->
<!--    <p><b>Role:</b> {{ user.role }}</p>-->

<!--    <ShowSchedule />-->
<!--    <button @click="$router.push('/edit-jadwal')">Edit</button>-->
<!--    <button @click="$router.push('/lihat-antrean-d')">Lihat</button>-->

<!--    <button @click="logout">Logout</button>-->
<!--  </div>-->
<!--  <div v-else>-->
<!--    <p>Not logged in.</p>-->
<!--  </div>-->
</template>

<script setup lang="ts">
import ShowSchedule from '../components/ShowSchedule.vue'
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/user.ts'
import router from "../router";
import { useScheduleStore } from '../stores/schedule.ts'
import NavBar from "../components/NavBar.vue";
const scheduleStore = useScheduleStore()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

onMounted(() => {
  userStore.fetchCurrentUser()
})
onMounted(() => {
  scheduleStore.fetchSchedule()
})

const logout = () => {
  userStore.logout();
  router.push('/')
};

</script>