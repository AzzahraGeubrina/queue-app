import { defineStore } from 'pinia'
import axios from 'axios'
import router from "../router";

interface Antrean {
    id: number
    no_antrean: number
    status: string
    nama_pasien: string
    tanggal_antrean: string
    sesi_id: number
    estimasi_waktu: string
}

interface DaftarAntreanDto {
    sesi_id: number
    nama_pasien: string
}

export const useAntreanStore = defineStore('antrean', {
    state: () => ({
        antrean: null as Antrean | null,
        loading: false,
        error: '',
    }),
    actions: {
        async fetchAntrean(){
            try {
                const res = await axios.get(`http://localhost:3000/user/antrean`, {
                    headers: {
                        'Authorization': 'Bearer ' + localStorage.getItem('token') // atau sumber token kamu
                    }
                })
                this.antrean = res.data // null jika belum daftar
            } catch (err) {
                this.antrean = null
            }
        },
        async daftarAntrean(dto: DaftarAntreanDto) {
            this.error = ''
            try {
                await axios.post('http://localhost:3000/api/antrean/register', dto, {
                    headers: {
                        'Authorization': 'Bearer ' + localStorage.getItem('token') // atau sumber token kamu
                    }
                })
                await router.push('/lihat-antrean')
            } catch (err: any) {
                this.error = err?.response?.data?.message || 'Gagal daftar antrean'
                throw err
            }
        },
        async sisaAntrean(userId: number) {
            this.error = ''
            try {
                await axios.post('http://localhost:3000/api/antrean/sisaAntrean', userId, {
                    headers: {
                        'Authorization': 'Bearer ' + localStorage.getItem('token') // atau sumber token kamu
                    }
                })
            } catch (err: any) {
                this.error = err?.response?.data?.message || 'Gagal'
                throw err
            }
        },
        clear() {
            this.antrean = null
        }
    }
})