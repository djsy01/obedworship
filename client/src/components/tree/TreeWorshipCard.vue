<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { Worship } from '@/api/worship';
import { getYouTubeEmbedUrl } from '@/components/worship-detail/youtube';
import { toAbsoluteFileUrl } from '@/config/env';

const props = defineProps<{ worship: Worship; upcoming: boolean }>();
const poster = computed(() => toAbsoluteFileUrl(props.worship.poster_url));
const video = computed(() => getYouTubeEmbedUrl(props.worship.promo_video || ''));
const weekday = new Intl.DateTimeFormat('ko-KR', { weekday: 'short' });
const displayDate = computed(() => {
  const date = props.worship.date;
  return `${date.slice(5).replace('-', '.')}(${weekday.format(new Date(`${date}T00:00:00`))})`;
});
</script>

<template>
  <article class="tree-card">
    <p class="tree-card-label">{{ upcoming ? '다음 집회' : '지난 집회' }}</p>
    <img v-if="poster" :src="poster" :alt="`${worship.title} 포스터`" class="tree-poster" />
    <iframe
      v-else-if="video"
      :src="video"
      :title="`${worship.title} 홍보 영상`"
      class="tree-video"
      allowfullscreen
    />
    <h2>{{ worship.title }}</h2>
    <p class="tree-date">
      <time :datetime="worship.date">{{ displayDate }}</time>
      <span v-if="worship.start_time">{{ ' ' + worship.start_time }}</span>
    </p>
    <RouterLink class="tree-link" :to="{ name: 'worship-detail', params: { id: worship.id } }">
      집회 안내 보기 →
    </RouterLink>
  </article>
</template>
