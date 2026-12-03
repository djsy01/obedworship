import { isAxiosError } from "axios";
import { ref, type Ref } from "vue";
import { adminUsersApi } from "@/api/adminUsers";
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
      if (isAxiosError(error) && error.response?.status === 403) {
        lookupMessage.value = "관리자 권한으로만 이메일을 검색할 수 있습니다. 사용자 ID를 직접 입력해 주세요.";
        return;
      }
      lookupMessage.value = "이메일 검색에 실패했습니다. 다시 시도하거나 사용자 ID를 직접 입력해 주세요.";
    }
  }

  return { emailQuery, lookupMessage, lookupUserId };
}
