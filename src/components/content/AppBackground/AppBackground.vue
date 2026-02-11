<script lang="ts" setup>
import { GlobalThemeOverrides } from "naive-ui";

const themeOverrides: GlobalThemeOverrides = {
  Input: {
    caretColor: "black",
    border: "1px solid #989898",
    borderFocus: "none",
    borderHover: "none",
    boxShadowFocus: "none",
    color: "none",
  },
};
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <div
      class="bg-gradient-to-r from-slate-50/90 via-blue-100/80 to-purple-100/70 backdrop-blur-sm w-screen h-screen rounded-lg pl-6 pr-10 flex font-base"
    >
      <slot></slot>
    </div>
  </n-config-provider>
</template>
