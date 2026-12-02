<template>
  <RouterView v-if="route.meta.bare" />
  <MainLayout v-else>
    <RouterView />
  </MainLayout>
</template>

<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import MainLayout from './layouts/MainLayout.vue'

const route = useRoute()
</script>
