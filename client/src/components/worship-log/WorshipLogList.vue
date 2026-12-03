<script setup lang="ts">
import type { Worship } from "@/api/worship";
import WorshipCard from "./WorshipCard.vue";

defineProps<{ loading: boolean; error: boolean; logs: Worship[]; isAdmin: boolean }>();
const emit = defineEmits<{ retry: []; detail: [id: number]; delete: [id: number] }>();
</script>

<template>
  <div v-if="loading" class="loading">로딩 중...</div>
  <div v-else-if="error" class="error-message">
    <p>정보를 가져오지 못했습니다.</p>
    <button class="btn primary" @click="emit('retry')">다시 시도</button>
  </div>
  <div v-else class="log-grid">
    <WorshipCard
      v-for="worship in logs" :key="worship.id" :worship="worship" :is-admin="isAdmin"
      @click="emit('detail', $event)" @edit="emit('detail', $event)" @delete="emit('delete', $event)"
    />
    <p v-if="logs.length === 0" class="empty-text">해당 조건에 맞는 집회 기록이 없습니다.</p>
  </div>
</template>
