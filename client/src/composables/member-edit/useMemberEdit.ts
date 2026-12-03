import { ref, watch } from "vue";
import type { Member } from "@/api/members";
import { errorMessage } from "@/api/errorMessage";
import { memberFields, memberSelections } from "./memberFields";
import { saveMember } from "./saveMember";
import { useMemberLookup } from "./useMemberLookup";
import { useMemberPhoto } from "./useMemberPhoto";

export function useMemberEdit(currentMember: () => Member | null | undefined, onSaved: () => void) {
  const form = ref(memberFields(currentMember()));
  const selections = ref(memberSelections(currentMember()));
  const photo = useMemberPhoto();
  const lookup = useMemberLookup(form);
  const isSubmitting = ref(false);

  watch(currentMember, (member) => {
    form.value = memberFields(member);
    selections.value = memberSelections(member);
    photo.reset();
  });

  function removePhoto() {
    form.value.photo_url = "";
    photo.reset();
  }

  async function handleSubmit() {
    isSubmitting.value = true;
    photo.message.value = "";
    try {
      const photoUrl = photo.file.value ? await photo.upload(form.value.photo_url) : form.value.photo_url;
      await saveMember(currentMember(), form.value, () => selections.value, photoUrl, (message) => {
        photo.message.value = message;
      });
      photo.message.value = "완료!";
      setTimeout(onSaved, 500);
    } catch (error: unknown) {
      console.error("저장 실패:", error);
      const message = errorMessage(error) || (error instanceof Error ? error.message : undefined);
      photo.message.value = `오류: ${message}`;
      alert(`저장에 실패했습니다: ${message}`);
    } finally {
      isSubmitting.value = false;
    }
  }

  return { form, selections, ...lookup, isSubmitting, handleSubmit, removePhoto,
    photoFile: photo.file, photoPreview: photo.preview, uploadMessage: photo.message, selectPhoto: photo.select };
}
