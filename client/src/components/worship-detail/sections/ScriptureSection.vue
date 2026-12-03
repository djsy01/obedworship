<script setup lang="ts">
import { computed } from "vue";
import type { Worship } from "@/api/worship";

const props = defineProps<{ worship: Worship; editMode: boolean }>();
const scripture = defineModel<string>();
const verses = computed(() => (props.worship.scripture_text || "").split("\n").map(line => {
  const match = /^(\d+) (.*)$/u.exec(line);
  return match ? { number: match[1], content: match[2] } : { number: "", content: line };
}));
</script>

<template>
  <section v-if="editMode || worship.scripture_text" class="info-section scripture-section">
    <div v-if="editMode" class="form-group">
      <label for="worship-scripture">주제 말씀</label>
      <input
id="worship-scripture" v-model="scripture" type="text" class="edit-input"
        placeholder="예) 마가복음 3장 1~4절"
      />
    </div>
    <template v-else>
      <h2 class="section-subtitle">주제 말씀</h2>
      <blockquote>
        <p v-for="verse in verses" :key="verse.number || verse.content">
          <span v-if="verse.number" class="verse-no">{{ verse.number }}</span><span>{{ verse.content }}</span>
        </p>
      </blockquote>
      <p v-if="worship.scripture_ref" class="scripture-reference">{{ worship.scripture_ref }}</p>
    </template>
  </section>
</template>
