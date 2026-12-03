<script setup lang="ts">
defineProps<{ verified: boolean; sending: boolean }>();
const email = defineModel<string>("email", { required: true });
const code = defineModel<string>("code", { required: true });
const emit = defineEmits<{ send: []; verify: [] }>();
</script>

<template>
  <div>
    <p class="section-subtitle">가입하신 이메일로 인증번호를 받아 확인합니다.</p>
    <div class="input-group">
      <label htmlFor="email">이메일</label>
      <input type="email" id="email" v-model="email" required :disabled="verified" placeholder="example@email.com" />
    </div>
    <div class="input-group">
      <label htmlFor="verificationCode">인증번호</label>
      <div class="input-with-button">
        <input type="text" id="verificationCode" v-model="code" required :disabled="verified" placeholder="인증코드 6자리" />
        <button type="button" class="btn primary" @click="emit('send')" :disabled="verified || sending">
          {{ sending ? "발송 중..." : "인증 발송" }}
        </button>
      </div>
    </div>
    <button type="button" class="btn login-btn" @click="emit('verify')" :disabled="verified">인증 확인</button>
    <p v-if="verified" class="panel-hint">이메일 인증이 완료되었습니다. 새 비밀번호를 입력해주세요.</p>
  </div>
</template>

<style scoped>
.panel-hint {
  font-size: 0.8rem;
  color: #4a1f2f;
  margin-top: 1rem;
  font-weight: 500;
}
.section-subtitle {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: #555;
}
</style>
