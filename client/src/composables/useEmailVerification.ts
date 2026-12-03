import { ref } from "vue";
import { errorMessage } from "@/api/errorMessage";

interface VerificationOptions {
  send: (email: string) => Promise<unknown>;
  verify: (email: string, code: string) => Promise<unknown>;
  sentMessage: string;
  verifiedMessage: string;
  invalidCodeMessage: string;
}

export function useEmailVerification(options: VerificationOptions) {
  const email = ref("");
  const verificationCode = ref("");
  const isVerified = ref(false);
  const isSendingCode = ref(false);

  async function sendCode() {
    if (!email.value) {
      alert("이메일을 입력해주세요.");
      return;
    }
    isSendingCode.value = true;
    try {
      await options.send(email.value);
      alert(options.sentMessage);
    } catch (error: unknown) {
      alert(errorMessage(error) || "인증번호 발송에 실패했습니다.");
    } finally {
      isSendingCode.value = false;
    }
  }

  async function verifyCode() {
    if (!verificationCode.value) {
      alert("인증번호를 입력해주세요.");
      return;
    }
    try {
      await options.verify(email.value, verificationCode.value);
      alert(options.verifiedMessage);
      isVerified.value = true;
    } catch (error: unknown) {
      alert(errorMessage(error) || options.invalidCodeMessage);
    }
  }

  return { email, verificationCode, isVerified, isSendingCode, sendCode, verifyCode };
}
