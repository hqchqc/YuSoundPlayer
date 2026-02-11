<script lang="ts" setup>
defineProps<{
  qrCodeImg: string;
}>();
</script>

<template>
  <div class="relative px-12">
    <img :src="qrCodeImg" class="w-20 h-20 my-1" />
    <div
      class="absolute inset-0 bg-white/90 cursor-not-allowed z-10 flex items-center justify-center text-[#666d7e] text-sm"
    >
      <div class="i-ix:success bg-[#e60026] inline-block w-6 h-6" />
    </div>
  </div>
</template>
