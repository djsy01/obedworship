<script setup lang="ts">
import { RouterLink } from 'vue-router';
import instagramIcon from '@/assets/icons/instagram.png';
import youtubeIcon from '@/assets/icons/Youtube.png';
import TreeWorshipCard from '@/components/tree/TreeWorshipCard.vue';
import { useTreeContent } from '@/composables/useTreeContent';
import '@/styles/Tree.css';

const { logo, loading, worship, upcoming } = useTreeContent();
</script>

<template>
  <main class="tree-page">
    <div class="tree-content">
      <img v-if="logo" :src="logo" alt="" class="tree-logo" @error="logo = ''" />
      <h1>OBED worship</h1>
      <blockquote class="tree-verse">
        너희는 너희 하나님 여호와를 순종하며<br />
        그를 경외하며 그 명령을 지키며 그 목소리를 청종하며<br />
        그를 섬기며 그에게 부종하고<br />
        (신명기 13:4)
      </blockquote>

      <nav class="tree-socials" aria-label="OBED worship 링크">
        <RouterLink to="/" aria-label="홈페이지">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="#7F5AF0" />
            <path d="M12 5.5 5 11.2V19h4.6v-4.4h4.8V19H19v-7.8z" fill="#fff" />
          </svg>
        </RouterLink>
        <a href="https://www.instagram.com/obed_worship/" target="_blank" rel="noopener" aria-label="Instagram">
          <img :src="instagramIcon" alt="" />
        </a>
        <a href="https://www.youtube.com/@OBED_WORSHIP" target="_blank" rel="noopener" aria-label="YouTube">
          <img :src="youtubeIcon" alt="" />
        </a>
      </nav>

      <p v-if="loading" class="tree-loading" role="status">불러오는 중</p>
      <TreeWorshipCard v-else-if="worship" :worship="worship" :upcoming="upcoming" />
      <RouterLink class="tree-link tree-qna" to="/qna">💬 Q&amp;A 질문하기 →</RouterLink>
    </div>
  </main>
</template>
