import { isAxiosError } from "axios";
import { ref } from "vue";
import { worshipApi, type Worship } from "@/api/worship";
import { useWorshipPoster } from "./useWorshipPoster";

export function useWorshipEditor(id: number, refresh: () => Promise<void>) {
  const form = ref<Record<string, string>>({});
  const editing = ref(false);
  const saveError = ref("");
  const poster = useWorshipPoster(id, refresh);
  let originalScripture = "";
  function resetForm(worship: Worship) {
    originalScripture = worship.scripture_ref || "";
    Object.assign(form.value, {
      title: worship.title || "", preacher: worship.preacher || "", worship_team: worship.worship_team || "",
      guest: worship.guest || "", description: worship.description || "", poster_url: worship.poster_url || "",
      scripture: originalScripture,
      comments: worship.comments || "", entry_time: worship.entry_time || "", start_time: worship.start_time || "",
      location: worship.location || "", location_link: worship.location_link || "",
      parking: worship.parking || "", seating: worship.seating || "",
      promo_video: worship.promo_video || "", prelisten_video: worship.prelisten_video || "",
      opening_songs_text: worship.opening_songs?.join("\n") || "",
      celebration_songs_text: worship.celebration_songs?.join("\n") || "",
      excluded_songs_text: worship.excluded_songs?.join("\n") || "",
    });
  }
  async function toggleEditing() {
    if (!editing.value) { editing.value = true; return; }
    saveError.value = "";
    try {
      const toList = (text: string) => text.split("\n").map(line => line.trim()).filter(Boolean);
      const { opening_songs_text, celebration_songs_text, excluded_songs_text, scripture, ...fields } = form.value;
      await worshipApi.update(id, {
        ...fields,
        ...(scripture === originalScripture ? {} : { scripture }),
        opening_songs: toList(opening_songs_text),
        celebration_songs: toList(celebration_songs_text),
        excluded_songs: toList(excluded_songs_text),
      });
      alert("집회 정보가 저장되었습니다!");
      editing.value = false;
      await refresh();
    } catch (error) {
      const message = isAxiosError<{ message: string }>(error) ? error.response?.data?.message : undefined;
      saveError.value = message || "저장에 실패했습니다";
    }
  }
  return { form, editing, saveError, resetForm, toggleEditing, ...poster };
}
