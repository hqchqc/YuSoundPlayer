import { ref } from "vue";
import { UserPlaylists } from "../network/types";
import { useUserStore } from "../stores";
import { getUserPlaylists } from "../network/user";

export function useUserSongsLists() {
  const songsLists = ref<UserPlaylists[]>([]);
  const userStore = useUserStore();

  const fetchUserSongslists = async () => {
    if (!userStore.isLogin) return;

    const { data } = await getUserPlaylists(userStore.userId!);
    if (!data.value) return;
    songsLists.value = data.value?.playlist || [];
  };

  return {
    songsLists,
    fetchUserSongslists,
  };
}
