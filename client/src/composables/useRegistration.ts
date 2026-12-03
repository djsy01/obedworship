import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { authApi } from "@/api/auth";
import { useAuth } from "./useAuth";
import { useEmailVerification } from "./useEmailVerification";
import { usePasswordStrength } from "./usePasswordStrength";

export function useRegistration() {
  const router = useRouter();
  const { register, loading: isSubmitting, error } = useAuth();
  const verification = useEmailVerification({
    send: authApi.sendVerification,
    verify: authApi.verifyCode,
    sentMessage: "인증번호가 발송되었습니다. 이메일을 확인해주세요.",
    verifiedMessage: "이메일 인증이 완료되었습니다.",
    invalidCodeMessage: "인증번호가 올바르지 않습니다.",
  });
  const name = ref("");
  const phoneNumber = ref("");
  const password = ref("");
  const confirmPassword = ref("");
  const validation = usePasswordStrength(password, confirmPassword);
  const canSubmit = computed(() => verification.isVerified.value &&
    validation.isPasswordStrongEnough.value && validation.confirmPasswordError.value === null &&
    confirmPassword.value.length > 0);

  async function handleSubmit() {
    if (!verification.isVerified.value) {
      alert("이메일 인증을 먼저 완료해주세요.");
      return;
    }
    if (!canSubmit.value) {
      alert("비밀번호 조건을 확인해주세요.");
      return;
    }

    const ok = await register(verification.email.value, password.value, name.value, phoneNumber.value);
    if (ok) {
      alert("회원가입이 완료되었습니다!");
      router.push("/login");
    } else {
      alert(error.value || "회원가입에 실패했습니다.");
    }
  }

  return { ...verification, ...validation, name, phoneNumber, password, confirmPassword,
    canSubmit, isSubmitting, handleSubmit };
}
