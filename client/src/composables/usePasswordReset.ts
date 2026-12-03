import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { authApi } from "@/api/auth";
import { errorMessage } from "@/api/errorMessage";
import { useEmailVerification } from "./useEmailVerification";
import { usePasswordStrength } from "./usePasswordStrength";

export function usePasswordReset() {
  const router = useRouter();
  const verification = useEmailVerification({
    send: authApi.forgotPassword,
    verify: authApi.verifyResetCode,
    sentMessage: "입력하신 이메일로 인증번호가 발송되었습니다.",
    verifiedMessage: "이메일 인증이 완료되었습니다. 새 비밀번호를 입력해주세요.",
    invalidCodeMessage: "인증번호가 일치하지 않습니다.",
  });
  const isSubmitting = ref(false);
  const password = ref("");
  const confirmPassword = ref("");
  const validation = usePasswordStrength(password, confirmPassword);
  const canSubmit = computed(() => validation.isPasswordStrongEnough.value &&
    validation.confirmPasswordError.value === null && confirmPassword.value.length > 0);

  async function handleSubmit() {
    if (!canSubmit.value) {
      alert("비밀번호 조건을 확인해주세요.");
      return;
    }
    isSubmitting.value = true;
    try {
      await authApi.resetPassword(verification.email.value, password.value);
      alert("비밀번호 재설정이 완료되었습니다! 새로운 비밀번호로 로그인해주세요.");
      router.push("/login");
    } catch (error: unknown) {
      alert(errorMessage(error) || "비밀번호 재설정에 실패했습니다.");
    } finally {
      isSubmitting.value = false;
    }
  }

  return { ...verification, ...validation, password, confirmPassword, canSubmit, isSubmitting, handleSubmit };
}
