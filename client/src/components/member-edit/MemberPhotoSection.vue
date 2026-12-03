<script setup lang="ts">
import { ref } from "vue";

defineProps<{ preview: string; photoUrl: string; hasFile: boolean; message: string }>();
const emit = defineEmits<{ select: [file: File]; remove: [] }>();
const fileInput = ref<HTMLInputElement | null>(null);

function handleFileChange(event: Event) {
  const photo = (event.target as HTMLInputElement).files?.[0];
  if (photo) emit("select", photo);
}

function removePhoto() {
  emit("remove");
  if (fileInput.value) fileInput.value.value = "";
}
</script>

<template>
  <div class="form-section">
    <h3>사진</h3>
    <div class="photo-upload">
      <div class="photo-preview">
        <img v-if="preview || photoUrl" :src="preview || photoUrl" alt="미리보기" />
        <div v-else class="no-photo">사진 없음</div>
      </div>
      <div class="photo-controls">
        <input type="file" ref="fileInput" @change="handleFileChange" accept="image/*" style="display: none" />
        <button type="button" class="btn-upload" @click="fileInput?.click()">
          {{ hasFile ? '사진 변경' : '사진 선택' }}
        </button>
        <button v-if="hasFile || photoUrl" type="button" class="btn-remove" @click="removePhoto">사진 제거</button>
        <p class="upload-info">{{ message }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/MemberEditModal.css"></style>
