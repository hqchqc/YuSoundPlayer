export interface QrKeyResponse {
  data: {
    unikey: string;
    code: number;
  };
  code: number;
}

export interface QrCodeResponse {
  data: {
    qrimg: string;
    qrurl: string;
  };
  code: number;
}

export const QR_STATUS = {
  EXPIRED: 800 as const, // 二维码过期
  WAITING: 801 as const, // 等待扫码
  CONFIRMING: 802 as const, // 待确认
  SUCCESS: 803 as const, // 授权登录成功
} as const;

export type QrStatus = (typeof QR_STATUS)[keyof typeof QR_STATUS];

export interface UserInfo {
  avatarUrl: string;
  nickname: string;
}

export interface QrCodeStatusResponse extends UserInfo {
  code: QrStatus;
  cookie: string;
  message: string;
}

interface AccountInfo {
  id: number;
  createTime: number;
}

interface ProfileInfo {
  userId: number;
  createTime: number;
  nickname: string;
  province: number;
  vipType: number;
  avatarUrl: string;
  backgroundUrl: string;
}

export interface LoginStatusResponse {
  data: {
    account: AccountInfo;
    code: number;
    profile: ProfileInfo;
  };
}

export interface UserResponse {
  account: AccountInfo;
  code: number;
  profile: ProfileInfo;
}

export interface SearchPlaceholderResponse {
  code: number;
  data: {
    showKeyword: string;
  };
  message: string;
}

export interface UserPlaylists {
  id: number;
  name: string;
  coverImgUrl: string;
}
export interface UserPlaylistsResponse {
  code: number;
  more: boolean;
  playlist: UserPlaylists[];
}
