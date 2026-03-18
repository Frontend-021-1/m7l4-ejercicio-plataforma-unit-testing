<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['submit'])

const email = ref('')
const password = ref('')

const emailRegex = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/

const isEmailValid = computed(() => {
  return emailRegex.test(email.value)
})
const isPasswordValid = computed(() => {
  return password.value.length >= 6
})

const isFormValid = computed(() => {
  return emailRegex.test(email.value) && password.value.length
})

const handleSubmit = () => {
  email.value = email.value.trim()
  emit('submit', { email: email.value, password: password.value })
  password.value = ''
}
</script>

<template>
  <div class="container-fluid vh-100">
    <div class="row h-100 align-items-center justify-content-end">
      <div class="col-md-3">
        <h1 class="display-3">Login</h1>
        <form @submit.prevent="handleSubmit" data-test="login-form">
          <div class="form-floating mb-3">
            <input class="form-control" :class="{ 'border-danger': !isEmailValid }" type="email" id="email"
              placeholder="mail@mail.com" v-model.trim="email">
            <label for="email">Email</label>
            <span v-if="!isEmailValid" data-test="error-email" class="small text-danger">Email inválido</span>
          </div>
          <div class="form-floating mb-3">
            <input class="form-control" :class="{ 'border-danger': !isPasswordValid }" type="password" name="password"
              id="password" placeholder="123456" v-model="password">
            <label for="password">Password</label>
            <span v-if="!isPasswordValid" data-test="error-password" class="small text-danger">Contraseña
              inválida</span>
          </div>
          <div>
            <button data-test="submit-btn" type="submit" :disabled="!isFormValid"
              class="btn btn-primary">Ingresar</button>
          </div>
        </form>
      </div>
      <div class="col-md-6">
        <img src="https://picsum.photos/id/1067/1000/1080" alt="">
      </div>
    </div>

  </div>
</template>

<style scoped>
img {
  height: 100%;
  width: 100%;
  object-fit: contain;
  border-radius: 10px;
}
</style>