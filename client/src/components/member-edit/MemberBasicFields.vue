<script setup lang="ts">
import { isAdmin, isSuperAdmin } from "@/composables/session";
import { affiliations } from "./memberOptions";
defineProps<{ lookupMessage: string }>();
const name = defineModel<string>("name", { required: true });
const affiliation = defineModel<string>("affiliation", { required: true });
const userId = defineModel<number | undefined>("userId", { required: true });
const emailQuery = defineModel<string>("emailQuery", { required: true });
const description = defineModel<string>("description", { required: true });
const emit = defineEmits<{ lookup: [] }>();
</script>
<template>
  <div class="form-section">
    <h3>기본 정보</h3>
    <div class="form-group">
      <label for="name">이름 <span class="required">*</span></label>
      <input id="name" v-model="name" type="text" required placeholder="홍길동" />
    </div>
    <div class="form-group">
      <label for="affiliation">소속 <span class="required">*</span></label>
      <select id="affiliation" v-model="affiliation" required>
        <option value="">선택하세요</option>
        <option v-for="option in affiliations" :key="option" :value="option">{{ option }}</option>
      </select>
    </div>
    <div class="form-group">
      <label for="user_id">연결할 사용자 ID</label>
      <input id="user_id" v-model.number="userId" type="number" min="1" placeholder="users.id 입력 (선택)" />
      <p v-if="isAdmin && !isSuperAdmin" class="lookup-message">
        이메일 검색은 관리자만 사용할 수 있어요. 사용자 ID를 직접 입력해 주세요.
      </p>
    </div>
    <div v-if="isSuperAdmin" class="form-group user-lookup">
      <label for="user_email">사용자 이메일로 찾기</label>
      <div class="user-lookup-row">
        <input id="user_email" v-model="emailQuery" type="email" placeholder="email@example.com" />
        <button type="button" class="btn-lookup" @click="emit('lookup')">검색</button>
      </div>
      <p class="lookup-message" role="status">{{ lookupMessage }}</p>
    </div>
    <div class="form-group">
      <label for="description">소개/설명</label>
      <textarea id="description" v-model="description" rows="3" placeholder="멤버에 대한 간단한 소개를 입력하세요"></textarea>
    </div>
  </div>
</template>
<style scoped src="@/styles/MemberEditModal.css"></style>
<style scoped>
.user-lookup-row input[type="email"] {
  flex: 1;
  min-width: 0;
  padding: 0.75rem;
  border: 1px solid var(--ow-border-stronger);
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  background: var(--ow-surface-2);
  color: var(--ow-text-strong);
}
</style>
