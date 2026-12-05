<script setup lang="ts">
import trackUrl from '@/assets/tree/build-up.mp3';
import coverUrl from '@/assets/tree/build-up-cover.jpg';
import { useAudioPlayer, formatTime } from '@/composables/useAudioPlayer';
import '@/styles/TreeSong.css';

const { audio, playing, current, duration, toggle, seek, syncTime, syncPlayback } = useAudioPlayer();
</script>

<template>
  <section class="tree-song">
    <h2 class="tree-song-label">미리듣기</h2>
    <div class="tree-song-player">
      <img class="tree-song-cover" :src="coverUrl" alt="" width="64" height="64" />
      <div class="tree-song-body">
        <h3 class="tree-song-title">Build Up</h3>
        <p class="tree-song-artist">OBED worship</p>
        <div class="tree-song-controls">
          <button type="button" :aria-label="playing ? '일시정지' : '재생'" @click="toggle">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path v-if="playing" d="M6 4h4v16H6zm8 0h4v16h-4z" />
              <path v-else d="M8 5v14l11-7z" />
            </svg>
          </button>
          <input
            type="range"
            aria-label="재생 위치"
            :aria-valuetext="formatTime(current)"
            min="0"
            :max="duration"
            :value="current"
            :disabled="!duration"
            step="any"
            @input="seek"
          />
          <span class="tree-song-time">{{ formatTime(current) }} / {{ formatTime(duration) }}</span>
        </div>
      </div>
    </div>
    <audio
      ref="audio"
      :src="trackUrl"
      preload="metadata"
      @loadedmetadata="syncTime"
      @timeupdate="syncTime"
      @playing="syncPlayback"
      @pause="syncPlayback"
      @ended="syncPlayback"
    ></audio>
  </section>
</template>
