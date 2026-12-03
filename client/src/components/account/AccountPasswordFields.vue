<script setup lang="ts">
import { computed } from "vue";
import { PASSWORD_STRENGTH_LABEL, type PasswordStrength } from "@/composables/usePasswordStrength";

const props = defineProps<{
  strength: PasswordStrength | null;
  error: string | null;
  confirmError: string | null;
  reset?: boolean;
}>();
const password = defineModel<string>("password", { required: true });
const confirm = defineModel<string>("confirm", { required: true });
const passwordId = computed(() => props.reset ? "newPassword" : "password");
const confirmId = computed(() => props.reset ? "confirmNewPassword" : "confirmPassword");
</script>

<template>
  <div class="input-group">
    <label :htmlFor="passwordId">{{ reset ? "새 비밀번호" : "비밀번호" }}</label>
    <input
      type="password" :id="passwordId" v-model="password" :placeholder="reset ? undefined : 'password'"
      required
    />
    <p v-if="strength" class="password-strength" :class="strength">
      비밀번호 강도: {{ PASSWORD_STRENGTH_LABEL[strength] }}
    </p>
    <p v-if="error" class="field-error">{{ error }}</p>
  </div>
  <div class="input-group">
    <label :htmlFor="confirmId">{{ reset ? "새 비밀번호 확인" : "비밀번호 확인" }}</label>
    <input
      type="password" :id="confirmId" v-model="confirm" :placeholder="reset ? undefined : 'confirm password'"
      required
    />
    <p v-if="confirmError" class="field-error">{{ confirmError }}</p>
  </div>
</template>
