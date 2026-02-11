import useYlFetch from "./request";
import { UserPlaylistsResponse, UserResponse } from "./types";

// 1.获取账号信息
export function getUserAccount() {
  return useYlFetch("/user/account").post().json<UserResponse>();
}
// 2.获取用户歌单
export function getUserPlaylists(uid: number, limit = 100, offset = 0) {
  return useYlFetch(`/user/playlist?uid=${uid}&limit=${limit}&offset=${offset}`)
    .post()
    .json<UserPlaylistsResponse>();
}
