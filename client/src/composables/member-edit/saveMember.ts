import { memberApi, type Member } from "@/api/members";
import type { MemberFields, MemberSelections } from "./memberFields";

export async function saveMember(
  member: Member | null | undefined,
  form: MemberFields,
  getSelections: () => MemberSelections,
  photoUrl: string,
  setMessage: (message: string) => void,
) {
  const data = {
    ...form,
    description: form.description || undefined,
    photo_url: photoUrl || undefined,
    instagram_url: form.instagram_url || undefined,
    youtube_url: form.youtube_url || undefined,
  };

  let memberId: number;
  if (member) {
    setMessage("멤버 정보 수정 중...");
    await memberApi.update(member.id, data);
    memberId = member.id;
  } else {
    setMessage("새 멤버 추가 중...");
    memberId = (await memberApi.create(data)).data.id;
  }

  setMessage("역할 및 포지션 업데이트 중...");
  await memberApi.updateRoles(memberId, getSelections().roles);
  await memberApi.updateWorshipPositions(memberId, getSelections().worship);
  await memberApi.updateStepPositions(memberId, getSelections().step);
}
