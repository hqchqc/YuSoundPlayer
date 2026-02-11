import useYlFetch from "./request";
import type {
  LoginStatusResponse,
  QrCodeResponse,
  QrCodeStatusResponse,
  QrKeyResponse,
} from "./types";

// 1.二维码 key 生成接口
export function generateQrKey() {
  return useYlFetch("/login/qr/key").post().json<QrKeyResponse>();
}
// 2.二维码生成接口
export function generateQrCode(unikey: string) {
  return useYlFetch(`/login/qr/create?key=${unikey}&qrimg=true`).post().json<QrCodeResponse>();
}
// 3.二维码检测扫码状态接口
export function checkQrCodeStatus(unikey: string) {
  return useYlFetch(`/login/qr/check?key=${unikey}`).post().json<QrCodeStatusResponse>();
}
// 4.登录状态
export function checkloginStatus() {
  return useYlFetch("/login/status").post().json<LoginStatusResponse>();
}
