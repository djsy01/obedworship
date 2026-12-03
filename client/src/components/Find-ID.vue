<script setup lang="ts">
import { useFindId } from "@/composables/useFindId";
import FindIdForm from "./account/FindIdForm.vue";
import "../styles/Login.css";

const { name, phoneNumber, isIdFound, foundId, handleFindId } = useFindId();
</script>

<template>
  <div class="login-container">
    <div class="login-box">
      <h3>아이디 찾기</h3>
      <FindIdForm v-model:name="name" v-model:phone-number="phoneNumber" :found="isIdFound" @submit="handleFindId" />
      <div v-if="isIdFound" class="result-box">
        <p>회원님의 아이디는 <strong>{{ foundId }}</strong> 입니다.</p>
        <RouterLink to="/login" class="btn primary small">로그인으로 돌아가기</RouterLink>
      </div>
      <div class="form-links">
        <RouterLink to="/login">로그인</RouterLink>
        <RouterLink to="/reset-password">비밀번호 재설정하기</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.result-box {
  margin-top: 1.5rem;
  padding: 1rem;
  border: 1px solid #f0d4e0;
  background: #fff7f9;
  border-radius: 0.5rem;
  text-align: center;
}
.result-box p {
  font-size: 1rem;
  margin: 0 0 1rem;
}
.result-box strong {
  color: #4a1f2f;
  font-weight: 700;
}
</style>
