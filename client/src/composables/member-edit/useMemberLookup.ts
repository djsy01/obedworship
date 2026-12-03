import { isAxiosError } from "axios";
import { ref, type Ref } from "vue";
import { lookupUserByEmail } from "@/api/members";
import type { MemberFields } from "./memberFields";

export function useMemberLookup(form: Ref<MemberFields>) {
  const emailQuery = ref("");
  const lookupMessage = ref("");

  async function lookupUserId() {
    lookupMessage.value = "";
    const email = emailQuery.value.trim().toLowerCase();
    if (!email) {
      lookupMessage.value = "이메일을 입력하세요.";
      return;
    }

    try {
      const { data: { data: user } } = await lookupUserByEmail(email);
      form.value.user_id = user.id;
      lookupMessage.value = `사용자 ID ${user.id} (${user.name}) 연결됨`;
    } catch (error: unknown) {
      if (isAxiosError(error) && error.response?.status === 404) {
        lookupMessage.value = "해당 이메일의 사용자를 찾지 못했습니다.";
        return;
      }
      lookupMessage.value = "이메일 검색에 실패했습니다. 다시 시도하거나 사용자 ID를 직접 입력해 주세요.";
    }
  }

  return { emailQuery, lookupMessage, lookupUserId };
}
