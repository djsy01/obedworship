<script setup lang="ts">
defineProps<{ found: boolean }>();
const name = defineModel<string>("name", { required: true });
const phoneNumber = defineModel<string>("phoneNumber", { required: true });
const emit = defineEmits<{ submit: [] }>();
</script>

<template>
  <form class="login-form" @submit.prevent="emit('submit')">
    <p class="section-subtitle" style="margin-bottom: 1.5rem">
      가입 시 등록한 이름과 휴대폰 번호를 입력하여 아이디를 찾습니다.
    </p>
    <div class="input-group">
      <label htmlFor="name">이름</label>
      <input type="text" id="name" v-model="name" placeholder="name" required />
    </div>
    <div class="input-group">
      <label htmlFor="phoneNumber">휴대폰 번호</label>
      <input type="tel" id="phoneNumber" v-model="phoneNumber" placeholder="010-0000-0000" required />
    </div>
    <button type="submit" class="btn primary login-btn" :disabled="found">아이디 찾기</button>
  </form>
</template>

<style scoped>
.section-subtitle {
  font-size: 0.9rem;
  color: #555;
}
</style>
