<script setup lang="ts">
import { usePasswordReset } from "@/composables/usePasswordReset";
import AccountPasswordFields from "./account/AccountPasswordFields.vue";
import ResetVerificationStep from "./account/ResetVerificationStep.vue";
import "../styles/Login.css";
import "../styles/Register.css";

const { email, verificationCode, isVerified, isSendingCode, sendCode, verifyCode, password,
  confirmPassword, passwordStrength, passwordError, confirmPasswordError, canSubmit,
  isSubmitting, handleSubmit } = usePasswordReset();
</script>

<template>
  <div class="login-container">
    <div class="login-box">
      <h3>비밀번호 재설정</h3>
      <form class="login-form" @submit.prevent="handleSubmit">
        <ResetVerificationStep
          v-if="!isVerified" v-model:email="email" v-model:code="verificationCode"
          :verified="isVerified" :sending="isSendingCode" @send="sendCode" @verify="verifyCode"
        />
        <div v-else>
          <p class="section-subtitle">새로운 비밀번호를 입력해주세요.</p>
          <AccountPasswordFields
            v-model:password="password" v-model:confirm="confirmPassword" reset :strength="passwordStrength"
            :error="passwordError" :confirm-error="confirmPasswordError"
          />
          <button type="submit" class="btn primary login-btn" :disabled="!canSubmit || isSubmitting">
            {{ isSubmitting ? "처리 중..." : "비밀번호 재설정" }}
          </button>
        </div>
      </form>
      <div class="form-links">
        <RouterLink to="/login">로그인</RouterLink>
        <RouterLink to="/find-id">아이디 찾기</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.section-subtitle {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: #555;
}
</style>
