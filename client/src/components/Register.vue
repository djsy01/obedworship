<script setup lang="ts">
import { useRegistration } from "@/composables/useRegistration";
import AccountPasswordFields from "./account/AccountPasswordFields.vue";
import RegisterVerificationFields from "./account/RegisterVerificationFields.vue";
import "../styles/Register.css";

const { email, verificationCode, isVerified, isSendingCode, sendCode, verifyCode, name,
  phoneNumber, password, confirmPassword, passwordStrength, passwordError,
  confirmPasswordError, canSubmit, isSubmitting, handleSubmit } = useRegistration();
</script>

<template>
  <div class="register-container">
    <div class="register-box">
      <h3>회원가입</h3>
      <form class="register-form" @submit.prevent="handleSubmit">
        <RegisterVerificationFields
          v-model:email="email" v-model:code="verificationCode" :verified="isVerified" :sending="isSendingCode"
          @send="sendCode" @verify="verifyCode"
        />
        <div class="input-group">
          <label htmlFor="name">사용자 이름</label>
          <input type="text" id="name" v-model="name" placeholder="name" required />
        </div>
        <div class="input-group">
          <label htmlFor="phoneNumber">전화번호</label>
          <input type="tel" id="phoneNumber" v-model="phoneNumber" placeholder="010-0000-0000" required />
        </div>
        <AccountPasswordFields
          v-model:password="password" v-model:confirm="confirmPassword" :strength="passwordStrength"
          :error="passwordError" :confirm-error="confirmPasswordError"
        />
        <button type="submit" class="btn primary register-btn" :disabled="!canSubmit || isSubmitting">
          {{ isSubmitting ? "처리 중..." : "회원가입" }}
        </button>
      </form>
      <div class="form-links">
        <span>이미 계정이 있으신가요?</span>
        <RouterLink to="/login">로그인</RouterLink>
      </div>
    </div>
  </div>
</template>
