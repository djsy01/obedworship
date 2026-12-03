<script setup lang="ts">
import type { Member } from "@/api/members";
import { useMemberEdit } from "@/composables/member-edit/useMemberEdit";
import MemberBasicFields from "./member-edit/MemberBasicFields.vue";
import MemberPhotoSection from "./member-edit/MemberPhotoSection.vue";
import MemberSocialFields from "./member-edit/MemberSocialFields.vue";
import MemberPositionGroup from "./member-edit/MemberPositionGroup.vue";
import { roleOptions, worshipPositionOptions, stepPositionOptions } from "./member-edit/memberOptions";

const props = withDefaults(defineProps<{ isOpen: boolean; member?: Member | null }>(), { member: undefined });
const emit = defineEmits<{ close: []; success: [] }>();
const closeModal = () => emit("close");
const { form, selections, emailQuery, lookupMessage, lookupUserId, isSubmitting,
  handleSubmit, photoFile, photoPreview, uploadMessage, selectPhoto, removePhoto } = useMemberEdit(
  () => props.member,
  () => { emit("success"); closeModal(); },
);
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <div class="modal-header">
        <h2>{{ member ? '멤버 수정' : '새 멤버 추가' }}</h2>
        <button class="close-btn" @click="closeModal">×</button>
      </div>
      <form @submit.prevent="handleSubmit" class="modal-form">
        <MemberBasicFields
          v-model:name="form.name" v-model:affiliation="form.affiliation" v-model:user-id="form.user_id"
          v-model:email-query="emailQuery" v-model:description="form.description" :lookup-message="lookupMessage"
          @lookup="lookupUserId"
        />
        <MemberPhotoSection
          :preview="photoPreview" :photo-url="form.photo_url" :has-file="!!photoFile" :message="uploadMessage"
          @select="selectPhoto" @remove="removePhoto"
        />
        <MemberSocialFields v-model:instagram="form.instagram_url" v-model:youtube="form.youtube_url" />
        <MemberPositionGroup v-model="selections.roles" title="역할 (Roles)" :options="roleOptions" />
        <MemberPositionGroup v-model="selections.worship" title="Worship 포지션" :options="worshipPositionOptions" />
        <MemberPositionGroup v-model="selections.step" title="Step 포지션" :options="stepPositionOptions" />
        <div class="form-section">
          <h3>추가 설정</h3>
          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.is_active" />
              <span>활성 상태</span>
            </label>
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-cancel" @click="closeModal">취소</button>
          <button type="submit" class="btn-submit" :disabled="isSubmitting">
            {{ isSubmitting ? '저장 중...' : member ? '수정하기' : '추가하기' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
<style scoped src="@/styles/MemberEditModal.css"></style>
