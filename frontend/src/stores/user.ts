import { defineStore } from 'pinia'
import axios from 'axios'

export interface User {
    email: string
    phone: string
    nama?: string
    role: string
    [key: string]: any // untuk field tambahan jika ada
}

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null as User | null,
        token: localStorage.getItem('token') || '',
        error: 'Login Gagal',
        registerError: 'Register Gagal',
        registerSuccess: false,
    }),
    actions: {
        async login(email: string, password: string) {
            this.error = ''
            try {
                const res = await axios.post('http://localhost:3000/auth/login', { email, password })
                this.token = res.data.access_token
                localStorage.setItem('token', this.token)
                await this.fetchCurrentUser()
                return true
            } catch (err: any) {
                this.error = err.response?.data?.message || 'Login error'
                this.user = null
                return false
            }
        },

        async register(email: string, password: string, phone: string, nama?: string) {
            this.registerError = ''
            this.registerSuccess = false
            try {
                await axios.post('http://localhost:3000/auth/register', { email, password, nama, phone })
                this.registerSuccess = true
            } catch (err: any) {
                this.registerError = err.response?.data?.message || 'Register error'
            }
        },

        async fetchCurrentUser() {
            if (!this.token) {
                this.user = null
                return
            }
            try {
                const res = await axios.get('http://localhost:3000/auth/current', {
                    headers: { Authorization: `Bearer ${this.token}` },
                })
                this.user = res.data
                console.log(this.token)
            } catch (err) {
                this.user = null
            }
        },

        logout() {
            this.token = ''
            localStorage.removeItem('token')
            this.user = null
        },
    },
})