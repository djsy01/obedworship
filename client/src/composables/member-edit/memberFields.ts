import type { Member } from "@/api/members";

export function memberFields(member?: Member | null) {
  return {
    name: member?.name ?? "",
    affiliation: member?.affiliation ?? "",
    user_id: member?.user_id ?? undefined,
    description: member?.description || "",
    photo_url: member?.photo_url || "",
    instagram_url: member?.instagram_url || "",
    youtube_url: member?.youtube_url || "",
    is_active: member?.is_active ?? true,
  };
}

export type MemberFields = ReturnType<typeof memberFields>;

export function memberSelections(member?: Member | null) {
  const fromEnum = (value: string) => value.replace(/_/g, " ");
  return {
    roles: member?.member_roles?.map((role) => fromEnum(role.role_type)) ?? [],
    worship: member?.member_worship_positions?.map((item) => fromEnum(item.position_type)) ?? [],
    step: member?.member_step_positions?.map((item) => fromEnum(item.position_type)) ?? [],
  };
}

export type MemberSelections = ReturnType<typeof memberSelections>;
