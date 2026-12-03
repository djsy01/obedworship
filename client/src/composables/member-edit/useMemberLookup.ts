import { ref, type Ref } from "vue";
import { adminUsersApi } from "@/api/adminUsers";
import { errorMessage } from "@/api/errorMessage";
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
      const { data: { data: users } } = await adminUsersApi.searchByEmail(email);
      const user = users.find(candidate => candidate.email.toLowerCase() === email);
      if (user) {
        form.value.user_id = user.id;
        lookupMessage.value = `사용자 ID ${user.id} 연결됨`;
      } else {
        lookupMessage.value = "해당 이메일의 사용자를 찾지 못했습니다.";
      }
    } catch (error: unknown) {
      lookupMessage.value = errorMessage(error) || "사용자 조회에 실패했습니다.";
    }
  }

  return { emailQuery, lookupMessage, lookupUserId };
}
