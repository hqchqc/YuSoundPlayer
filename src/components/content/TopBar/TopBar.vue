<script setup lang="ts">
import TopBarProfile from "./TopBarProfile/TopBarProfile.vue";
import TopBarSearch from "./TopBarSearch.vue";
import TopBarWin from "./TopBarWin.vue";
</script>

<template>
  <div class="flex justify-between items-center">
    <TopBarSearch />
    <TopBarProfile />
    <TopBarWin />
  </div>
</template>
