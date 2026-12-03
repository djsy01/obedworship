<script setup lang="ts">
defineProps<{ title: string; options: string[] }>();
const selected = defineModel<string[]>({ required: true });
</script>

<template>
  <div class="form-section">
    <h3>{{ title }}</h3>
    <div class="checkbox-grid">
      <label v-for="option in options" :key="option" class="checkbox-label">
        <input type="checkbox" :value="option" v-model="selected" />
        <span>{{ option }}</span>
      </label>
    </div>
  </div>
</template>

<style scoped src="@/styles/MemberEditModal.css"></style>
