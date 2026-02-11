import type { StateTree } from "pinia";
import type { GenericStore, PersistOptions } from "./types";

/**
 * 批量更新state（简化多字段更新操作）
 * @param store Pinia实例
 * @param partialState 要更新的state片段
 * 修复点：给泛型S添加 StateTree 约束
 */
export function patchState<S extends StateTree>(store: GenericStore<S>, partialState: Partial<S>) {
  store.$patch(partialState);
}

/**
 * 重置store并触发回调（可选）
 * @param store Pinia实例
 * @param callback 重置后的回调
 * 修复点：给泛型S添加 StateTree 约束
 */
export function resetStore<S extends StateTree>(store: GenericStore<S>, callback?: () => void) {
  store.$reset();
  callback?.();
}

/**
 * 生成持久化配置（统一持久化规则）
 * @param options 自定义持久化配置
 * @returns 标准化的持久化配置
 */
export function createPersistConfig(options: PersistOptions = {}) {
  return {
    key: options.key || "",
    storage: options.storage || localStorage,
    paths: options.paths || [],
  };
}
