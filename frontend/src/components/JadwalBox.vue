<template>
  <div>
    <h2>Jadwal Mingguan</h2>
    <div v-for="(hariData, hari) in jadwal" :key="hari" class="hari">
      <h3>
        {{ capitalize(hari) }}
        <span v-if="hariData.is_khusus">(Khusus)</span>
        <button @click="startEdit(hari)">Edit</button>
      </h3>
      <ul v-if="editHari !== hari">
        <li v-for="sesi in hariData.sesi" :key="sesi.sesi">
          <strong>{{ sesi.sesi }}</strong>: {{ sesi.waktu_mulai }} - {{ sesi.waktu_akhir }}
        </li>
      </ul>
      <!-- Form Edit -->
      <div v-else>
        <form @submit.prevent="submitEdit(hari)">
          <div v-for="(sesi, idx) in editData.sesi" :key="sesi.sesi">
            <span>{{ sesi.sesi }}</span>
            <input v-model="editData.sesi[idx].waktu_mulai" placeholder="Waktu Mulai" />
            <input v-model="editData.sesi[idx].waktu_akhir" placeholder="Waktu Akhir" />
          </div>
          <button type="submit">Simpan</button>
          <button type="button" @click="editHari = null">Batal</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const jadwal = ref({})
const editHari = ref(null)
const editData = ref({})

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function startEdit(hari) {
  editHari.value = hari
  editData.value = JSON.parse(JSON.stringify(jadwal.value[hari]))
}

async function submitEdit(hari) {
  try {
    await axios.patch(`http://localhost:3000/api/jadwal/jadwaleminggu/${hari}`, editData.value)
    jadwal.value[hari] = JSON.parse(JSON.stringify(editData.value))
    editHari.value = null
    alert('Jadwal berhasil diupdate!')
  } catch (e) {
    alert('Gagal update jadwal: ' + (e?.response?.data?.message || e.message))
  }
}
import { onMounted } from 'vue'


const loading = ref(false)
const error = ref('')


async function fetchJadwal() {
  loading.value = true
  error.value = ''
  try {
    const res = await axios.get('http://localhost:3000/api/jadwal/jadwaleminggu')
    jadwal.value = res.data
  } catch (e) {
    error.value = e?.response?.data?.message || 'Gagal memuat jadwal'
  }
  loading.value = false
}
async function fetchJadwalKhusus() {
  loading.value = true
  error.value = ''
  try {
    const res = await axios.get('http://localhost:3000/api/jadwal/jadwalKhusus')
    jadwal.value = res.data
  } catch (e) {
    error.value = e?.response?.data?.message || 'Gagal memuat jadwal'
  }
  loading.value = false
}

onMounted(() => {
  fetchJadwal()
  fetchJadwalKhusus()
})
</script>
