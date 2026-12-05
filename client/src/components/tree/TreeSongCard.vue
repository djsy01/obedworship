<script setup lang="ts">
import '@/styles/TreeSong.css';

const trackUrl = 'https://soundcloud.com/obed-497061928/build-up-1';
const playerUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}`
  + '&color=%237f5af0&auto_play=false&hide_related=true&show_comments=false'
  + '&show_user=true&show_reposts=false&visual=false';
</script>

<template>
  <section class="tree-song">
    <h2 class="tree-song-label">미리듣기</h2>
    <iframe
      class="tree-song-player"
      :src="playerUrl"
      title="Build Up - SoundCloud"
      loading="lazy"
      allow="autoplay"
    ></iframe>
  </section>
</template>
