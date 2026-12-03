<script setup lang="ts">
defineProps<{ years: number[]; isAdmin: boolean }>();
const selectedYear = defineModel<string | number>({ required: true });
const emit = defineEmits<{ add: [] }>();
</script>

<template>
  <div class="section-controls">
    <label class="field">
      <span class="field-label">연도</span>
      <select v-model="selectedYear">
        <option value="">전체</option>
        <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
      </select>
    </label>
    <button v-if="isAdmin" class="btn primary" @click="emit('add')">+ 집회 추가</button>
  </div>
</template>
