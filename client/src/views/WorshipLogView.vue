<script setup lang="ts">
import { useAuth } from "@/composables/useAuth";
import { useWorshipLogs } from "@/composables/useWorshipLogs";
import AddWorshipModal from "@/components/worship-log/AddWorshipModal.vue";
import WorshipLogFilters from "@/components/worship-log/WorshipLogFilters.vue";
import WorshipLogList from "@/components/worship-log/WorshipLogList.vue";
import "../styles/WorshipLog.css";

const { isAdmin } = useAuth();
const { selectedYear, showAddModal, loading, error, years, filteredLogs,
  fetchWorships, goToDetail, deleteWorship, handleAddSubmit } = useWorshipLogs();
</script>

<template>
  <div class="page">
    <section class="section">
      <div class="section-header">
        <div>
          <h1 class="section-title">집회안내</h1>
          <p class="section-subtitle">OBED Worship의 지난 집회 기록을 확인하세요. 각 집회에 대한 상세 정보와 설교 영상, 찬양 영상도 함께 제공합니다.</p>
        </div>
        <WorshipLogFilters v-model="selectedYear" :years="years" :is-admin="isAdmin" @add="showAddModal = true" />
      </div>
      <AddWorshipModal
        v-if="isAdmin" :show="showAddModal" :loading="loading"
        @close="showAddModal = false" @submit="handleAddSubmit"
      />
      <WorshipLogList
        :loading="loading" :error="error" :logs="filteredLogs" :is-admin="isAdmin"
        @retry="fetchWorships" @detail="goToDetail" @delete="deleteWorship"
      />
    </section>
  </div>
</template>
