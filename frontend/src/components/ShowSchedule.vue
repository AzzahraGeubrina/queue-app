<template>
  <div>
    <button v-if="!show" @click="generateSchedule">Generate Schedule</button>
    <div v-if="scheduleStore.loading">Loading...</div>
    <div v-if="scheduleStore.error">{{ scheduleStore.error }}</div>
    <ul v-if="show && scheduleStore.scheduleList.length > 0">
      <li v-for="schedule in scheduleStore.scheduleList" :key="schedule.jadwal_harian_id">
        {{ schedule.hari }} ({{ schedule.sesi }}):
        {{ formatTime(schedule.waktu_mulai) }} - {{ formatTime(schedule.waktu_akhir) }}
      </li>
    </ul>
    <button v-if="show" @click="hideSchedule">Tutup</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScheduleStore } from '../stores/schedule'
const scheduleStore = useScheduleStore()
const show = ref(false)

function generateSchedule() {
  scheduleStore.fetchSchedule()
  show.value = true
}
function hideSchedule() {
  show.value = false
  scheduleStore.clear()
}
function formatTime(t: string) {
  if (!t) return ''
  const d = new Date(t)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>