<script setup lang="ts">

import NavBar from "../components/NavBar.vue";
import { storeToRefs } from 'pinia'
import {onMounted, onUnmounted, ref, watch} from 'vue'
import {useAntreanStore} from "../stores/antrean.ts";
import {useUserStore} from "../stores/user.ts";
const antreanStore = useAntreanStore()

const { antrean } = storeToRefs(antreanStore)

const targetTime = ref<number | null>(antrean.value ? new Date(antrean.value.estimasi_waktu).getTime() : null);
const timeLeft = ref<number>(targetTime.value ? targetTime.value - Date.now() : 0);

let timer: number | undefined;

const updateCountdown = () => {
  if (targetTime.value) {
    timeLeft.value = Math.max(targetTime.value - Date.now(), 0);
  }
};

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
onMounted(() => {
  if (!user.value) userStore.fetchCurrentUser()
  console.log()
})

onMounted(() => {
  timer = setInterval(updateCountdown, 1000);
});
onMounted(() => {
  antreanStore.fetchAntrean();
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

// Watch data antrean: jika berubah (misal user baru mendaftar antrean), update targetTime
watch(() => antrean.value?.estimasi_waktu, (val) => {
  if (val) {
    targetTime.value = new Date(val).getTime();
    updateCountdown();
  } else {
    targetTime.value = null;
    timeLeft.value = 0;
  }
});
import { useScheduleStore } from '../stores/schedule'
const scheduleStore = useScheduleStore()
const { jadwalBySesi } = storeToRefs(scheduleStore)

watch(
    () => antrean.value?.sesi_id,
    (sesi_id) => {
      if (sesi_id) {
        scheduleStore.fetchJadwalBySesiId(sesi_id)
      }
    },
    { immediate: true }
)

</script>

<template>
<NavBar />
<!--  <div v-if="antrean">-->
<!--    <p><b>No. Antrean:</b> {{ antrean.nomor }}</p>-->
<!--    <p><b>Status:</b> {{ antrean.status }}</p>-->
<!--    <p><b>Nama Pasien:</b> {{ antrean.nama_pasien }}</p>-->
<!--    <p><b>Tanggal:</b> {{ new Date(antrean.tanggal_antrean).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</p>-->
<!--    <p><b>Estimasi:</b> {{ new Date(antrean.estimasi_waktu).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit' }) }}</p>-->
<!--    <div v-if="timeLeft > 0">-->
<!--      Waktu tersisa: {{ days }} hari {{ hours }} jam {{ minutes }} menit {{ seconds }} detik-->
<!--    </div>-->
<!--    <div v-else>-->
<!--      Waktu habis!-->
<!--    </div>-->
<!--  </div>-->
<!--  <div v-else> Kamu belum memiliki antrean</div>-->

<!--  <div class="antrean-container">-->
<!--    <div class="antrean-left">-->
<!--      <div class="no-antrean">{{ antrean?.no_antrean }}</div>-->
<!--    </div>-->
<!--    <div class="antrean-right">-->
<!--      <div class="info-item">-->
<!--        <span class="icon material-icons">person</span>-->
<!--        <div class="info-label">Nama Pasien</div>-->
<!--        <div class="info-value">{{ antrean?.nama_pasien }}</div>-->
<!--      </div>-->
<!--      <div class="info-item">-->
<!--        <span class="icon material-icons">phone</span>-->
<!--        <div class="info-label">No Telepon</div>-->
<!--        <div class="info-value">{{ user?.phone }}</div>-->
<!--      </div>-->
<!--      <div class="info-item">-->
<!--        <span class="icon material-icons">event</span>-->
<!--        <div class="info-label">Sesi</div>-->
<!--        <div class="info-value">{{ jadwalBySesi?.sesi }}</div>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
  <div class="antrean-card">
    <div class="antrean-left">
      <div class="antrean-label">No. Antrean</div>
      <div class="antrean-number">{{ antrean?.no_antrean }}</div>
    </div>
    <div class="antrean-divider"></div>
    <div class="antrean-right">
      <div class="antrean-info">
        <div class="icon-circle">
          <img width="40" src="../assets/icon-card-1.png" alt="user"/>
        </div>
        <div class="info-text">
          <div class="info-label">Nama lengkap Pasien</div>
          <div class="info-main">{{ antrean?.nama_pasien }}</div>
        </div>
      </div>
      <div class="antrean-info">
        <div class="icon-circle">
          <img width="40" src="../assets/icon-card-2.png" alt="user"/>
        </div>
        <div class="info-text">
          <div class="info-label">Tanggal Antrean</div>
          <div class="info-main">{{ jadwalBySesi?.tanggal }}</div>
        </div>
      </div>
      <div class="antrean-info">
        <div class="icon-circle">
          <img width="40" src="../assets/icon-card-3.png" alt="user"/>
        </div>
        <div class="info-text">
          <div class="info-label">Sesi antrean</div>
          <div class="info-main">{{ jadwalBySesi?.textSesi }}</div>
        </div>
      </div>
    </div>
  </div>
  <p>*Mohon tunjukkan nomor antrean sebelum memasuki ruang praktik.</p>
  <router-link to="/antrean-terdaftar">
    <button style="background-color: #7A869A; color: #ffffff" >Lihat Antrean</button>
  </router-link>
</template>

<style scoped>

</style>