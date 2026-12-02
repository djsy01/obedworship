import { ref } from "vue";
import { worshipApi } from "@/api/worship";
import { worshipPhotoApi } from "@/api/worship-photos";

export function useWorshipPoster(id: number, refresh: () => Promise<void>) {
  const posterUploadOpen = ref(false);
  const posterFullscreenOpen = ref(false);
  const uploadingPoster = ref(false);

  async function removePoster() {
    if (!confirm("포스터를 삭제하시겠습니까?")) return;
    try {
      await worshipApi.update(id, { poster_url: "" });
      alert("포스터가 삭제되었습니다!");
      await refresh();
    } catch { alert("포스터 삭제에 실패했습니다"); }
  }

  async function uploadPoster(file: File) {
    uploadingPoster.value = true;
    try {
      const { data } = await worshipPhotoApi.uploadFile(file);
      await worshipApi.update(id, { poster_url: data.url });
      alert("포스터가 업로드되었습니다!");
      posterUploadOpen.value = false;
      await refresh();
    } catch { alert("포스터 업로드에 실패했습니다."); }
    finally { uploadingPoster.value = false; }
  }

  return { posterUploadOpen, posterFullscreenOpen, uploadingPoster, removePoster, uploadPoster };
}
