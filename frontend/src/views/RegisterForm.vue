<!--<template>-->
<!--  <form @submit.prevent="submit">-->
<!--    <div>-->
<!--      <input v-model="email" type="email" placeholder="Email" required />-->
<!--    </div>-->
<!--    <div>-->
<!--      <input v-model="password" type="password" placeholder="Password" required />-->
<!--    </div>-->
<!--    <div>-->
<!--      <input v-model="phone" type="text" placeholder="Nomor telepon" required />-->
<!--    </div>-->
<!--    <div>-->
<!--      <input v-model="nama" type="text" placeholder="Nama lengkap (Opsional)" required />-->
<!--    </div>-->
<!--    <button type="submit">Register</button>-->
<!--    <div v-if="userStore.error" style="color: red">{{ userStore.error }}</div>-->
<!--    <div v-if="userStore.registerSuccess" style="color: green">Register sukses, silakan login!</div>-->
<!--  </form>-->
<!--  <div>-->
<!--    <router-link to="/login">Sudah punya akun? Login</router-link>-->
<!--  </div>-->
<!--</template>-->
<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <img src="/src/assets/logoApp.png" alt="Habb Dental Clinic">
    </div>
  </nav>

  <div class="split-login">

    <div class="split-left">
      <form @submit.prevent="submit" class="login-form">
        <h3>Welcome!</h3>
        <h2>Masuk</h2>
        <p>Masuk untuk mulai mengantre.</p>
        <div>
          <label>Email:</label>
          <input v-model="email" type="email" required />
        </div>
        <div>
          <label>Nomor Telepon:</label>
          <input v-model="phone" type="tel" required />
        </div>
        <div>
          <label>Password:</label>
          <input v-model="password" type="password" required />
        </div>
        <button type="submit">Register</button>
        <div v-if="userStore.error" style="color: red">{{ userStore.error }}</div>
        <div>
          <div v-if="userStore.registerSuccess" >
            Register sukses, silakan <router-link to="/login">login</router-link>
          </div>
          <div v-else>
            Sudah punya akun? <router-link to="/login">Login</router-link>
          </div>
        </div>
      </form>
    </div>
    <div class="split-right">
      <img
          src="/src/assets/logo.png"
          alt="App logo"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {useUserStore} from "../stores/user.ts";

const email = ref('');
const password = ref('');
const phone = ref('');
const nama = ref('');
const userStore = useUserStore();

const submit = () => {
  userStore.register(email.value, password.value, phone.value, nama.value);
};
</script>