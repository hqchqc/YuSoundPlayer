<script lang="ts" setup>
defineProps<{
  qrCodeImg: string;
}>();
</script>

<template>
  <div class="flex flex-col items-center">
    <img :src="qrCodeImg" class="w-20 h-20 my-1" />
    <div class="text-[#666d7e] text-sm flex items-center">
      使用
      <div class="i-ri:netease-cloud-music-fill w-6 h-6 bg-[#e60026] inline-block ml-1" />
      <span class="color-[#e60026] mr-1">网易云音乐APP</span>
      扫码登录
    </div>
  </div>
</template>
