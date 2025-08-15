<script setup lang="ts">
import NavBar from "../components/NavBar.vue";
import { storeToRefs } from 'pinia'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useAntreanStore } from "../stores/antrean.ts";
import { useUserStore } from "../stores/user.ts";
import { useScheduleStore } from '../stores/schedule'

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
})

// Countdown computed
const hours = computed(() => Math.floor((timeLeft.value / (1000 * 60 * 60)) % 24).toString().padStart(2, "0"));
const minutes = computed(() => Math.floor((timeLeft.value / (1000 * 60)) % 60).toString().padStart(2, "0"));
const seconds = computed(() => Math.floor((timeLeft.value / 1000) % 60).toString().padStart(2, "0"));

onMounted(() => {
  timer = setInterval(updateCountdown, 1000);
  antreanStore.fetchAntrean();
  console.log(sisaAntrean)
});
onUnmounted(() => {
  if (timer) clearInterval(timer);
});

watch(() => antrean.value?.estimasi_waktu, (val) => {
  if (val) {
    targetTime.value = new Date(val).getTime();
    updateCountdown();
  } else {
    targetTime.value = null;
    timeLeft.value = 0;
  }
});

const scheduleStore = useScheduleStore()
watch(
    () => antrean.value?.sesi_id,
    (sesi_id) => {
      if (sesi_id) {
        scheduleStore.fetchJadwalBySesiId(sesi_id)
      }
    },
    { immediate: true }
)


const sisaAntrean = ref<number | null>(null)
const sisaAntreanLoading = ref(false)

async function fetchSisaAntrean() {
  sisaAntreanLoading.value = true
  try {
    const res = await fetch('http://localhost:3000/api/antrean/sisaAntrean', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token') || ''}`
      }
    });
    const text = await res.text()
    console.log("Raw response:", text)
    const num = parseInt(text, 10)
    if (!isNaN(num)) {
      sisaAntrean.value = num
    } else {
      try {
        const data = JSON.parse(text)
        sisaAntrean.value = data.sisaAntrean ?? null
      } catch {
        sisaAntrean.value = null
      }
    }
  } catch (e) {
    sisaAntrean.value = null
  } finally {
    sisaAntreanLoading.value = false
  }
}

watch([user, antrean], () => {
  if (user.value && antrean.value) fetchSisaAntrean()
}, { immediate: true })
</script>

<template>
  <NavBar />
  <div class="antrean-status-card">
    <div class="antrean-left-circle">
      <div class="antrean-circle-label-top">Tersisa</div>
      <div class="antrean-circle-number">
        <!-- Gunakan sisaAntrean jika sudah ada, fallback ke no_antrean -->
        <span v-if="sisaAntrean !== null && !sisaAntreanLoading">{{ sisaAntrean }}</span>
        <span v-else-if="sisaAntreanLoading">...</span>
        <span v-else>{{ sisaAntrean }}</span>
      </div>
      <div class="antrean-circle-label-bottom">Antrean Lagi</div>
    </div>
    <div class="antrean-status-content">
      <h2>Hi, {{antrean?.nama_pasien}}!</h2>
      <p>Terima kasih sudah menunggu.</p>
      <p>
        Kami akan memberitahukanmu setiap antrean berkurang dimulai dari tiga antrean terakhir.
      </p>
      <div v-if="timeLeft > 0">
        <div class="antrean-estimasi-label">Estimasi sisa waktu antrean anda:</div>
        <span class="antrean-estimasi-box">{{ hours }}:{{ minutes }}:{{ seconds }}</span>
      </div>
      <div v-else>Anda akan segera dipanggil!</div>
      <button class="antrean-batal-btn">Batalkan antrean</button>
    </div>
  </div>
</template>

<style scoped>
</style>