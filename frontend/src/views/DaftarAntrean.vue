<script setup lang="ts">
import { useAntreanStore } from '../stores/antrean'
import {ref, onMounted, watch} from 'vue'
import axios from 'axios'
import NavBar from "../components/NavBar.vue";

const antreanStore = useAntreanStore()
const tanggalList = ref<{ tanggal: string, label: string }[]>([]);const selectedTanggal = ref('')
const sesiList = ref<{ sesi_id: number, label: string }[]>([]);const selectedSesiId = ref('')
const nama_pasien = ref('')
const daftarLoading = ref(false)
const daftarError = ref('')

onMounted(async () => {
  await antreanStore.fetchAntrean()
  await fetchJadwalSeminggu()
})
watch(selectedTanggal, async (tgl) => {
  selectedSesiId.value = ''
  sesiList.value = []
  if (tgl) {
    try {
      const res = await axios.get('http://localhost:3000/api/jadwal/SesibyTanggal', { params: { tanggal: tgl } })
      sesiList.value = res.data // [{sesi_id, label}]
      console.log(selectedSesiId.value)
    } catch (e) {
      sesiList.value = []
    }
  }
})

async function fetchJadwalSeminggu() {
  try {
    const res = await axios.get('http://localhost:3000/api/jadwal/seminggu')
    tanggalList.value = res.data.data // [{tanggal, label}]
    console.log(tanggalList.value)
  } catch (e) {
    tanggalList.value = []
  }
}
async function daftarAntrean() {
  daftarError.value = ''
  daftarLoading.value = true
  try {
    await antreanStore.daftarAntrean({
      sesi_id: Number(selectedSesiId.value),
      nama_pasien: nama_pasien.value,
    })
    await antreanStore.fetchAntrean()
    selectedTanggal.value = ''
    selectedSesiId.value = ''
    nama_pasien.value = ''
    console.log(sesiList.value)
  } catch (err: any) {
    daftarError.value = err?.response?.data?.message || 'Gagal daftar antrean'
  } finally {
    daftarLoading.value = false
  }
}
// import { storeToRefs } from 'pinia'
// import {onUnmounted} from 'vue'
// import { requestFcmToken } from "../fcm";
//
//
// onMounted(async () => {
//   const token = await requestFcmToken();
//   if (token) {
//     // Simpan ke backend, localStorage, dsb.
//     console.log("FCM Token:", token);
//   }
// });
//
// const { antrean } = storeToRefs(antreanStore)
//
// const targetTime = ref<number | null>(antrean.value ? new Date(antrean.value.estimasi_waktu).getTime() : null);
// const timeLeft = ref<number>(targetTime.value ? targetTime.value - Date.now() : 0);
//
// let timer: number | undefined;
//
// const updateCountdown = () => {
//   if (targetTime.value) {
//     timeLeft.value = Math.max(targetTime.value - Date.now(), 0);
//   }
// };
//
// // const days = computed(() => Math.floor(timeLeft.value / (1000 * 60 * 60 * 24)));
// // const hours = computed(() => Math.floor((timeLeft.value / (1000 * 60 * 60)) % 24));
// // const minutes = computed(() => Math.floor((timeLeft.value / (1000 * 60)) % 60));
// // const seconds = computed(() => Math.floor((timeLeft.value / 1000) % 60));
//
// onMounted(() => {
//   timer = setInterval(updateCountdown, 1000);
// });
//
// onUnmounted(() => {
//   if (timer) clearInterval(timer);
// });
//
// // Watch data antrean: jika berubah (misal user baru mendaftar antrean), update targetTime
// watch(() => antrean.value?.estimasi_waktu, (val) => {
//   if (val) {
//     targetTime.value = new Date(val).getTime();
//     updateCountdown();
//   } else {
//     targetTime.value = null;
//     timeLeft.value = 0;
//   }
// });

</script>

<template>
<NavBar />
  <div class="daftar-antrean">
    <form @submit.prevent="daftarAntrean">
      <div>
        <label for="tanggal">Pilih Tanggal:</label>
        <select id="tanggal" v-model="selectedTanggal" required>
          <option value="" disabled>Pilih tanggal</option>
          <option v-for="j in tanggalList" :key="j.tanggal" :value="j.tanggal">
            {{ j.label || j.tanggal }}
          </option>
        </select>
      </div>
      <div v-if="selectedTanggal">
        <label for="sesi">Pilih Sesi:</label>
        <select id="sesi" v-model="selectedSesiId" required>
          <option value="" disabled>Pilih sesi</option>
          <option v-for="s in sesiList" :key="s.sesi_id" :value="s.sesi_id">
            {{ s.label || s.sesi_id }}
          </option>
        </select>
      </div>
      <div>
        <label for="nama_pasien">Nama Pasien:</label>
        <input id="nama_pasien" v-model="nama_pasien" type="text" required />
      </div>
      <button style="background-color: #7A869A; color: #ffffff" :disabled="daftarLoading || !selectedTanggal || !selectedSesiId" type="submit">
        {{ daftarLoading ? 'Mendaftar...' : 'Daftar Antrean' }}
      </button>
    </form>
    <div v-if="daftarError" style="color: red;">{{ daftarError }}</div>
  </div>
</template>
