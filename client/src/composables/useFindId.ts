import { ref } from "vue";

export function useFindId() {
  const name = ref("");
  const phoneNumber = ref("");
  const isIdFound = ref(false);
  const foundId = ref("");

  function handleFindId() {
    // The ID lookup currently uses a local fixture.
    if (name.value === "홍길동" && phoneNumber.value === "010-1234-5678") {
      foundId.value = "h***@obed.com";
      isIdFound.value = true;
    } else {
      alert("입력 정보와 일치하는 아이디를 찾을 수 없습니다.");
      isIdFound.value = false;
    }
  }

  return { name, phoneNumber, isIdFound, foundId, handleFindId };
}
