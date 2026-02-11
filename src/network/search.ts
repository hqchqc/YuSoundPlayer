import useYlFetch from "./request";
import { SearchPlaceholderResponse } from "./types";

// 1.获取默认搜索关键词
export function getSearchPlaceholder() {
  return useYlFetch("/search/default").post().json<SearchPlaceholderResponse>();
}
