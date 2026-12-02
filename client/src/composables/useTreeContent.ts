import { onMounted, ref } from 'vue';
import { assetApi } from '@/api/assets';
import { worshipApi, type Worship } from '@/api/worship';
import { toAbsoluteFileUrl } from '@/config/env';

function getLocalDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function useTreeContent() {
  const logo = ref('');
  const loading = ref(true);
  const worship = ref<Worship>();
  const upcoming = ref(false);

  async function loadLogo() {
    try {
      const { data } = await assetApi.getByKey('home_logo');
      logo.value = toAbsoluteFileUrl(data.file_url);
    } catch {
      return;
    }
  }

  async function loadWorship() {
    try {
      const { data } = await worshipApi.getAll();
      const today = getLocalDate();
      const ordered = data.slice().sort((a, b) => a.date.localeCompare(b.date));
      const next = ordered.find(event => event.date >= today);
      worship.value = next ?? ordered[ordered.length - 1];
      upcoming.value = Boolean(next);
    } catch {
      return;
    } finally {
      loading.value = false;
    }
  }

  onMounted(() => {
    void loadLogo();
    void loadWorship();
  });

  return { logo, loading, worship, upcoming };
}
