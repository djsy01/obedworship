import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { worshipApi, type CreateWorshipDto, type Worship } from "@/api/worship";

const getYear = (date: string) => new Date(date + "T00:00:00").getFullYear();

export function useWorshipLogs() {
  const router = useRouter();
  const logs = ref<Worship[]>([]);
  const selectedYear = ref<string | number>("");
  const showAddModal = ref(false);
  const loading = ref(true);
  const error = ref(false);
  const years = computed(() => Array.from(new Set(logs.value.map((log) => getYear(log.date)))).sort((a, b) => b - a));
  const filteredLogs = computed(() => {
    const filtered = selectedYear.value
      ? logs.value.filter((log) => getYear(log.date) === Number(selectedYear.value))
      : [...logs.value];
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  });
  const goToDetail = (id: number) => router.push({ name: "worship-detail", params: { id: id.toString() } });

  async function fetchWorships() {
    loading.value = true;
    error.value = false;
    try { logs.value = (await worshipApi.getAll()).data; }
    catch { error.value = true; }
    finally { loading.value = false; }
  }

  async function deleteWorship(id: number) {
    if (!confirm("정말 이 집회를 삭제하시겠습니까?")) return;
    loading.value = true;
    try {
      await worshipApi.delete(id);
      alert("집회가 삭제되었습니다!");
      await fetchWorships();
    } catch { alert("집회 삭제에 실패했습니다"); }
    finally { loading.value = false; }
  }

  async function handleAddSubmit(data: CreateWorshipDto) {
    loading.value = true;
    try {
      const response = await worshipApi.create(data);
      alert("집회가 추가되었습니다!");
      showAddModal.value = false;
      await fetchWorships();
      goToDetail(response.data.id);
    } catch { alert("집회 추가에 실패했습니다"); }
    finally { loading.value = false; }
  }

  onMounted(fetchWorships);
  return { selectedYear, showAddModal, loading, error, years, filteredLogs,
    fetchWorships, goToDetail, deleteWorship, handleAddSubmit };
}
