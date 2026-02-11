<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useSearchPlaceholder } from "../../../composable/useSearchPlaceholder";

const router = useRouter();
const { placeholder, startPolling, stopPolling } = useSearchPlaceholder();

onMounted(() => startPolling());
onUnmounted(() => stopPolling());
</script>

<template>
  <div class="flex items-center gap-2">
    <div class="border border-[#e2e5e9] w-7 h-8 rounded-lg cursor-pointer" @click="router.back()">
      <div class="i-mdi-light:chevron-left w-full h-full"></div>
    </div>
    <n-input
      :input-props="{ id: 'search' }"
      :placeholder="placeholder"
      name="search"
      type="text"
      clearable
    >
      <template #prefix>
        <div class="i-mdi:magnify w-6 h-6 color-[#b6bcca] cursor-pointer hover:color-[#636979]" />
      </template>
    </n-input>
  </div>
</template>

<style scoped>
::v-deep(.n-input) {
  border-radius: 8px;
  background: linear-gradient(-90deg, #fdf2f8, #e0f2fe);
  backdrop-filter: blur(10px);
  border: none;
}
::v-deep(.n-input__border) {
  border: 1px solid #f6e2f1;
}
</style>
