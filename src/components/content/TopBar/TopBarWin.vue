<script setup lang="ts">
import { Window } from "@tauri-apps/api/window";
const appWindow = new Window("main");

const handleMinimize = () => appWindow.minimize();
const handleMaxmize = () => appWindow.toggleMaximize();
const handleClose = () => appWindow.close();
</script>

<template>
  <div class="flex items-cente gap-2">
    <div
      class="i-mdi:window-minimize bg-[#7b8086] w-5 h-5 cursor-pointer transform transition-800 hover:rotate-180"
      @click="handleMinimize"
    />
    <div
      class="i-mdi:window-maximize bg-[#7b8086] w-5 h-5 cursor-pointer transform transition-800 hover:rotate-180"
      @click="handleMaxmize"
    />
    <div
      class="i-mdi:window-close bg-[#7b8086] w-5 h-5 cursor-pointer transform transition-800 hover:rotate-180"
      @click="handleClose"
    />
  </div>
</template>
