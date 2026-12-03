<script setup lang="ts">
defineProps<{ verified: boolean; sending: boolean }>();
const email = defineModel<string>("email", { required: true });
const code = defineModel<string>("code", { required: true });
const emit = defineEmits<{ send: []; verify: [] }>();
</script>

<template>
  <div class="input-group">
    <label htmlFor="email">이메일</label>
    <div class="input-with-button">
      <input type="email" id="email" v-model="email" required :disabled="verified" placeholder="example@email.com" />
      <button type="button" class="btn primary" @click="emit('send')" :disabled="verified || sending">
        {{ sending ? "발송 중..." : "인증요청" }}
      </button>
    </div>
  </div>
  <div class="input-group">
    <label htmlFor="verificationCode">인증번호</label>
    <div class="input-with-button">
      <input type="text" id="verificationCode" v-model="code" required :disabled="verified" placeholder="인증코드 6자리" />
      <button type="button" class="btn" @click="emit('verify')" :disabled="verified">확인</button>
    </div>
  </div>
</template>
