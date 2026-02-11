import { defineStore } from "pinia";
import { createPersistConfig, patchState } from "../utils";
import type { GenericStore, UserState } from "../types";
import { checkloginStatus } from "../../network/topBar";

const initialState: UserState = {
  nickname: null,
  avatarUrl: null,
  isLogin: false,
  userId: null,
};

export const useUserStore = defineStore("user", {
  state: (): UserState => ({ ...initialState }),

  getters: {
    userInfo: (state) => ({
      nickname: state.nickname,
      avatarUrl: state.avatarUrl,
      isLogin: state.isLogin,
    }),
  },

  actions: {
    login(userInfo: Pick<UserState, "nickname" | "avatarUrl" | "isLogin">) {
      patchState(this as GenericStore<UserState>, {
        ...userInfo,
      });
    },
    logout() {
      this.$reset();
    },
    async checkStatusFromApi() {
      const { data: loginStatus } = await checkloginStatus();
      if (loginStatus.value?.data?.account) {
        this.isLogin = true;
      } else {
        this.$reset();
      }
    },
    async initUserInfo() {
      const persistedUser = localStorage.getItem("Yl-user");
      if (!persistedUser) {
        this.$reset();
        return;
      }
      const parsedUser = JSON.parse(persistedUser);
      patchState(this as GenericStore<UserState>, {
        ...parsedUser,
        isLogin: false,
      });
      await this.checkStatusFromApi();
    },
  },

  persist: createPersistConfig({
    key: "Yl-user",
    paths: ["nickname", "avatarUrl", "isLogin"],
  }),
});

export async function initUserStore() {
  const userStore = useUserStore();
  await userStore.initUserInfo();
  return userStore;
}
