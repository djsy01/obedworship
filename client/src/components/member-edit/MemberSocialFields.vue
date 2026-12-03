<script setup lang="ts">
const instagram = defineModel<string>("instagram", { required: true });
const youtube = defineModel<string>("youtube", { required: true });
</script>

<template>
  <div class="form-section">
    <h3>SNS 링크</h3>
    <div class="form-group">
      <label for="instagram">Instagram URL</label>
      <input id="instagram" v-model="instagram" type="url" placeholder="https://instagram.com/username" />
    </div>
    <div class="form-group">
      <label for="youtube">YouTube URL</label>
      <input id="youtube" v-model="youtube" type="url" placeholder="https://youtube.com/@username" />
    </div>
  </div>
</template>

<style scoped src="@/styles/MemberEditModal.css"></style>
