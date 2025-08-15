<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import NavBar from "../components/NavBar.vue";
// import {useAntreanStore} from "../stores/antrean.ts";
// import {storeToRefs} from "pinia";
interface Antrean {
  antrean_id: number;
  nama_pasien: string;
  status: string;
  estimasi_waktu: string;
  updated_at: string;
  no_antrean: number;
  phone: string;
  sesi: string;
}

const antreanList = ref<Antrean[]>([]);

const sesiId = ref(26) // set sesuai kebutuhan
// const antreanList = ref([])
const loading = ref(false)
const error = ref('')

async function fetchAntrean() {
  loading.value = true
  try {
    const res = await axios.get('http://localhost:3000/api/antrean/by-sesi', {
      params: { sesi_id: sesiId.value },
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    antreanList.value = res.data
    console.log(res.data);
  } catch (e) {
    error.value = 'Gagal memuat antrean'
  } finally {
    loading.value = false
  }
}

async function updateAntrean(antrean_id:any, action:any) {
  try {
    await axios.patch('http://localhost:3000/api/antrean/update', {
      sesi_id: Number(sesiId.value),
      antrean_id,
      action
    }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
    await fetchAntrean()
  } catch (e) {
    window.location.reload();
  }
}

onMounted(() => {
  fetchAntrean()
})
</script>

<template>
  <NavBar />
  <br>
  <br>
  Daftar Antrean
  <br>
  <br>
  <div class="antrean-table-container">
    <table class="antrean-table">
      <thead>
      <tr>
        <th>
          Nomor
          <span class="sort-arrow">&#8595;</span>
        </th>
        <th>
          Pasien
          <span class="sort-arrow">&#8595;</span>
        </th>
        <th>
          Status
          <span class="sort-arrow">&#8595;</span>
        </th>
        <th>
          Sesi
          <span class="sort-arrow">&#8595;</span>
        </th>
        <th>
          Aksi
          <span class="sort-arrow">&#8595;</span>
        </th><th>
          Waktu
          <span class="sort-arrow">&#8595;</span>
        </th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="antrean in antreanList" :key="antrean.antrean_id">
        <td>{{ antrean.no_antrean }}</td>
        <td>
          <div class="student-cell">
            <span class="student-avatar"></span>
            <div class="student-info">
              <div class="student-name">{{ antrean.nama_pasien }}</div>
              <div class="student-phone">{{ antrean.phone }}</div>
            </div>
          </div>
        </td>
        <td>
          <span class="status-badge"
                :class="{
      selesai: antrean.status === 'Selesai',
      menunggu: antrean.status === 'Menunggu'
    }"
          >{{ antrean.status }}</span>
        </td>
        <td>{{ antrean.sesi }}</td>
        <td>
          <button
              v-if="antrean.status === 'Menunggu'"
              @click="updateAntrean(antrean.antrean_id, 'Diperiksa')"
          >Panggil</button>
          <button
              v-if="antrean.status === 'Diperiksa'"
              @click="updateAntrean(antrean.antrean_id, 'Selesai')"
          >Selesai</button>
          <span v-if="antrean.status !== 'Menunggu' && antrean.status !== 'Diperiksa'">-</span>
        </td>
        <td>{{ antrean.updated_at }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.antrean-table-container {
  background: linear-gradient(137deg, #F2F7FA 0%, #F6FAFF 100%);
  border-radius: 20px;
  padding: 28px 18px 28px 18px;
  width: 830px;
  margin: 0 auto;
  font-family: 'Inter', Arial, sans-serif;
}
.status-badge {
  display: inline-block;
  padding: 6px 18px;
  border-radius: 16px;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.2px;
}

.status-badge.selesai {
  background: #D8F8E2;
  color: #3BA86C;
}

.status-badge.menunggu {
  background: #F9EFCA;
  color: #B1972C;
}

.antrean-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0px 3px 12px 0px #B2D8F233;
}

.antrean-table thead tr th {
  background: #fff;
  color: #222;
  padding: 18px 16px 14px 16px;
  font-size: 17px;
  font-weight: 600;
  text-align: left;
  border-bottom: 1.5px solid #E5E9F2;
}

.sort-arrow {
  color: #9DB5C9;
  font-size: 16px;
  margin-left: 6px;
  vertical-align: middle;
}

.antrean-table tbody tr {
  border-bottom: 1.5px solid #E5E9F2;
  transition: background 0.2s;
}
.antrean-table tbody tr:nth-child(even) {
  background: #F8F9FB;
}
.antrean-table tbody tr:hover {
  background: #F2F7FA;
}

.antrean-table td {
  padding: 15px 16px 15px 16px;
  font-size: 16px;
  color: #222;
  vertical-align: middle;
  text-align: left;
}

.antrean-table td button {
  background-color: #5a6377;
  color: #fff;
}

.student-cell {
  display: flex;
  align-items: center;
}

.student-avatar {
  width: 36px;
  height: 36px;
  background: #E5E9F2;
  border-radius: 50%;
  margin-right: 14px;
  display: inline-block;
}

.student-info {
  display: flex;
  flex-direction: column;
}

.student-name {
  font-weight: 500;
  color: #222;
  font-size: 16px;
}

.student-phone {
  color: #9DB5C9;
  font-size: 14px;
  margin-top: 2px;
}

.status-badge {
  display: inline-block;
  padding: 6px 18px;
  border-radius: 16px;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.2px;
}
.status-badge.antrean {
  background: #F9EFCA;
  color: #B1972C;
}
.status-badge.selesai {
  background: #D8F8E2;
  color: #3BA86C;
}

@media (max-width: 900px) {
  .antrean-table-container {
    width: 100%;
    padding: 8px;
  }
  .antrean-table {
    font-size: 14px;
  }
}
</style>