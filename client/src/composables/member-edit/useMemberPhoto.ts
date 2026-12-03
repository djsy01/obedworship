import { ref } from "vue";
import { memberApi } from "@/api/members";

export function useMemberPhoto() {
  const file = ref<File | null>(null);
  const preview = ref("");
  const message = ref("");

  function reset() {
    file.value = null;
    preview.value = "";
    message.value = "";
  }

  function select(photo: File) {
    if (!photo.type.startsWith("image/")) {
      message.value = "이미지 파일만 업로드 가능합니다.";
      return;
    }
    file.value = photo;
    message.value = `선택된 파일: ${photo.name}`;
    const reader = new FileReader();
    reader.onload = () => { preview.value = String(reader.result); };
    reader.readAsDataURL(photo);
  }

  async function upload(currentUrl: string) {
    if (!file.value) return currentUrl;
    message.value = "사진 업로드 중...";
    const { data } = await memberApi.uploadPhoto(file.value);
    message.value = "사진 업로드 완료!";
    return data.photo_url;
  }

  return { file, preview, message, reset, select, upload };
}
