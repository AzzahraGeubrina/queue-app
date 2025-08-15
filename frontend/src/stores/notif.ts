import { defineStore } from 'pinia'
import axios from 'axios'

export const useNotificationStore = defineStore('notification', {
    actions: {
        async sendNotification({ fcmToken, title, body }: { fcmToken: string, title: string, body: string }) {
            try {
                const response = await axios.post('http://localhost:3000/api/kirim-fcm', {
                    fcmToken,
                    title,
                    body,
                }, {
                    headers: {
                        'Authorization': 'Bearer ' + localStorage.getItem('token') // atau sumber token kamu
                    }
                })
                return response.data
            } catch (error) {
                throw error
            }
        }
    }
})