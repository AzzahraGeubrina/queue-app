import { defineStore } from 'pinia'
import axios from 'axios'

export const useScheduleStore = defineStore('schedule', {
    state: () => ({
        scheduleList: [] as any[],
        jadwalRutinByDay: {} as Record<string, any[]>,
        jadwalBySesi: null as null | {
            tanggal: string
            textSesi: string
        },
        loading: false,
        error: '',
    }),
    actions: {
        async fetchSchedule() {
            this.loading = true
            this.error = ''
            try {
                const res = await axios.get('http://localhost:3000/api/jadwal/seminggu')
                this.scheduleList = res.data.data
            } catch (err: any) {
                this.error = err.response?.data?.message || 'Gagal memuat schedule'
            }
            this.loading = false
        },
        clear() {
            this.scheduleList = []
            this.jadwalRutinByDay = {}
            this.jadwalBySesi = null
        },
        async getJadwalRutin() {
            this.loading = true
            this.error = ''
            try {
                const res = await axios.get('http://localhost:3000/api/jadwal/rutin')
                this.jadwalRutinByDay = res.data.data // pastikan backend mengirim field 'data'
            } catch (err: any) {
                this.error = err.response?.data?.message || 'Gagal memuat jadwal rutin'
            }
            this.loading = false
        },
        async fetchJadwalBySesiId(sesi_id: number | string) {
            this.loading = true
            this.error = ''
            try {
                const res = await axios.get(`http://localhost:3000/api/jadwal/jadwal/bySesi/${sesi_id}`)
                this.jadwalBySesi = res.data
            } catch (err: any) {
                this.error = err.response?.data?.message || 'Gagal memuat jadwal sesi'
                this.jadwalBySesi = null
            }
            this.loading = false
        }
    }
})