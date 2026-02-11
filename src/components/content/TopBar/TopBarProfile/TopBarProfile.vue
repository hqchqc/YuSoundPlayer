<script setup lang="ts">
import { computed } from "vue";
import QrCodeWaiting from "./QrCodeWaiting.vue";
import QrCodeConfirming from "./QrCodeConfirming.vue";
import QrCodeExpired from "./QrCodeExpired.vue";
import { QR_STATUS } from "../../../../network/types";
import { useQrCodePolling } from "../../../../composable/useQrCodeLogin";
import { useUserStore } from "../../../../stores";

const { qrCodeImg, qrCodeStatus, stopPolling, refreshQrCode } = useQrCodePolling();
const userStore = useUserStore();

const handleUpdateShow = async (show: boolean) => {
  if (show) {
    refreshQrCode();
  } else {
    stopPolling();
  }
};

const currentQrCodeComponent = computed(() => {
  switch (qrCodeStatus.value) {
    case QR_STATUS.WAITING:
      return QrCodeWaiting;
    case QR_STATUS.CONFIRMING:
      return QrCodeConfirming;
    default:
      return QrCodeExpired;
  }
});
</script>

<template>
  <div v-if="!userStore.isLogin">
    <n-popover
      trigger="click"
      style="
        padding: 10px;
        border-radius: 10px;
        background-image: linear-gradient(
          to right,
          rgba(250, 250, 250, 0.9),
          rgba(239, 246, 255, 0.8),
          rgba(250, 245, 255, 0.7)
        );
        backdrop-filter: blur(4px);
      "
      @update:show="handleUpdateShow"
    >
      <template #trigger>
        <div class="flex items-center gap-2 cursor-pointer hover:animate-bounce">
          <div class="i-streamline-ultimate-color:single-man-focus w-6 h-6"></div>
          <div class="color-[#666d7e]">请登录</div>
        </div>
      </template>

      <div class="flex flex-col justify-center items-center">
        <div class="color-[#333] font-bold text-lg">扫码登录</div>

        <component
          :is="currentQrCodeComponent"
          :qr-code-img="qrCodeImg || ''"
          @refreshQrCode="refreshQrCode"
          v-if="currentQrCodeComponent"
        />
      </div>
    </n-popover>
  </div>
  <div v-else>
    <div class="flex items-center gap-2">
      <div class="rounded-full overflow-hidden animate-spin ease-linear animate-duration-5000">
        <img :src="userStore.avatarUrl ?? ''" class="w-10 h-10" />
      </div>
      <div class="color-[#666d7e] font-bold">{{ userStore?.nickname }}</div>
    </div>
  </div>
</template>
