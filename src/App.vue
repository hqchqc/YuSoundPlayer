<script setup lang="ts">
import { RouterView } from "vue-router";
import AppBackground from "./components/content/AppBackground/AppBackground.vue";
import MainSideBar from "./components/content/MainSideBar/MainSideBar.vue";
import TopBar from "./components/content/TopBar/TopBar.vue";
import { initUserStore } from "./stores/modules/user";
import { onMounted } from "vue";

onMounted(async () => await initUserStore());
</script>

<template>
  <AppBackground>
    <!-- 侧边栏 -->
    <MainSideBar />
    <div data-tauri-drag-region class="pt-6 pl-10 w-full">
      <!-- 顶部栏 -->
      <TopBar />
      <!-- 内容区域 -->
      <RouterView v-slot="{ Component }">
        <transition name="fade">
          <component :is="Component" />
        </transition>
      </RouterView>
    </div>
  </AppBackground>
</template>
