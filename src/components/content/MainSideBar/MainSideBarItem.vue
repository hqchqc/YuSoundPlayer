<script setup lang="ts">
import { useRoute } from "vue-router";
import SidebarItem from "../../common/sidebar/SidebarItem.vue";
import { computed, onMounted } from "vue";
import { useUserSongsLists } from "../../../composable/useUserSongsLists";

const route = useRoute();
const { songsLists, fetchUserSongslists } = useUserSongsLists();
const favoriteSongslist = computed(() => {
  if (!songsLists.value.length) return [];

  return songsLists.value.slice(0, 1);
});

const createdPlaylists = computed(() => {
  if (!songsLists.value.length) return [];

  return songsLists.value.slice(1);
});

onMounted(() => fetchUserSongslists());
</script>

<template>
  <SideBar>
    <SidebarItem
      to="/home"
      active-class="!bg-[#fc3d49] text-white"
      class="flex justify-start items-center w-full rounded-md px-2 py-2 gap-2 hover:bg-[#e4e8ec]"
    >
      <div
        :class="route.path === '/home' ? 'bg-white' : 'bg-[#737b89]'"
        class="i-solar:home-smile-angle-bold w-4 h-5 bg-[#787c87]"
      ></div>
      <div class="text-sm">推荐</div>
    </SidebarItem>

    <SidebarItem
      to="/bookmark"
      active-class="!bg-[#fc3d49] text-white"
      class="flex justify-start items-center w-full rounded-md px-2 py-2 gap-2 hover:bg-[#e4e8ec]"
    >
      <div
        :class="route.path === '/bookmark' ? 'bg-white' : 'bg-[#737b89]'"
        class="i-solar:home-smile-angle-bold w-4 h-5 bg-[#737b89]"
      ></div>
      <div class="text-sm">喜欢</div>
    </SidebarItem>

    <div class="h-0.5 bg-[#f0f0f1]" />

    <n-collapse arrow-placement="right" :default-expanded-names="['1']">
      <n-collapse-item title="创建的歌单" name="1">
        <SidebarItem
          v-for="playlistsItem in createdPlaylists"
          :key="playlistsItem.id"
          :to="`/playlist/${playlistsItem.id}`"
          active-class="!bg-[#fc3d49] text-white"
          class="flex justify-start items-center w-full rounded-md px-2 py-2 gap-2 hover:bg-[#e4e8ec]"
        >
          <img :src="playlistsItem.coverImgUrl" class="w-8 h-8 rounded-sm" />
          <div class="text-xs line-clamp-2">{{ playlistsItem.name }}</div>
        </SidebarItem>
      </n-collapse-item>
    </n-collapse>
  </SideBar>
</template>

<style scoped>
::v-deep(.n-collapse-item__header-main) {
  font-size: 0.75rem !important;
  line-height: 1rem;
  color: #787f8d !important;
  padding-left: 8px !important;
}
::v-deep(.n-collapse-item__content-inner) {
  padding-top: 6px !important;
}
::v-deep(.n-collapse-item-arrow) {
  color: #787f8d !important;
}
</style>
