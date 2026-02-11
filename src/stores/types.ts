import type { StateTree, Store, _GettersTree, _ActionsTree } from "pinia";

/**
 * 通用Store类型 - 约束所有业务Store的基础结构
 */
export type GenericStore<
  S extends StateTree = StateTree,
  G extends _GettersTree<S> = _GettersTree<S>,
  A extends _ActionsTree = _ActionsTree,
> = Store<string, S, G, A>;

/**
 * 持久化配置类型
 */
export interface PersistOptions {
  key?: string;
  storage?: Storage; // localStorage/sessionStorage
  paths?: string[]; // 需要持久化的字段
}

export interface UserState {
  nickname: string | null;
  avatarUrl: string | null;
  isLogin: boolean;
  userId: number | null;
}
