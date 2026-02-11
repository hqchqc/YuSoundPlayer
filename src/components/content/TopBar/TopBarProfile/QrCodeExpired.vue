<script lang="ts" setup>
defineProps<{
  qrCodeImg: string;
}>();

defineEmits<{
  (e: "refreshQrCode"): void;
}>();
</script>

<template>
  <div class="relative flex flex-col items-center w-52">
    <img :src="qrCodeImg" class="w-20 h-20 inline-block my-1" />
    <div
      class="absolute w-20 h-20 inset-0 mx-auto bg-white/90 cursor-pointer z-10 flex items-center justify-center text-[#666d7e] text-sm"
    >
      <div
        class="i-ic:baseline-refresh bg-[#e60026] inline-block w-6 h-6"
        @click="$emit('refreshQrCode')"
      />
    </div>
    <div class="text-[#333] text-sm">二维码已失效,点击刷新</div>
  </div>
</template>
