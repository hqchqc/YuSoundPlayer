import { defineStore } from "pinia";
import { createPersistConfig } from "../utils";

// State类型定义
interface AppState {
  theme: "light" | "dark";
  language: "zh-CN" | "en-US";
  sidebarCollapsed: boolean;
}

// 初始State
const initialState: AppState = {
  theme: "light",
  language: "zh-CN",
  sidebarCollapsed: false,
};

/**
 * 应用配置Store
 */
export const useAppStore = defineStore("app", {
  state: (): AppState => ({ ...initialState }),

  getters: {
    // 类型安全的getter
    isDarkTheme: (state) => state.theme === "dark",
  },

  actions: {
    /**
     * 切换主题
     */
    toggleTheme() {
      this.theme = this.theme === "light" ? "dark" : "light";
    },

    /**
     * 设置语言
     * @param language 语言类型
     */
    setLanguage(language: AppState["language"]) {
      this.language = language;
    },

    /**
     * 切换侧边栏状态
     */
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed;
    },
  },

  // 持久化配置
  persist: createPersistConfig({
    key: "app-config",
    paths: ["theme", "language"],
  }),
});
