import { ref, shallowRef, onUnmounted } from "vue";
import { useIntervalFn } from "@vueuse/core";
import type { Pausable } from "@vueuse/core";
import { checkQrCodeStatus, generateQrCode, generateQrKey } from "../network/topBar";
import { QR_STATUS, type UserInfo, type QrStatus } from "../network/types";
import { getUserAccount } from "../network/user";
import { useUserStore } from "../stores";

interface QrCodeResult {
  qrimg: string;
  unikey: string;
}

interface QrCodeLoginReturn {
  qrCodeImg: ReturnType<typeof ref<string>>;
  qrCodeStatus: ReturnType<typeof ref<QrStatus>>;
  intervalControls: ReturnType<typeof shallowRef<Pausable | null>>;
  fetchQrCodeStatus: () => Promise<void>;
  stopPolling: () => void;
  refreshQrCode: () => Promise<void>;
}

export function useQrCodePolling(): QrCodeLoginReturn {
  const qrCodeImg = ref<string>("");
  const uniKey = ref<string>("");
  const qrCodeStatus = ref<QrStatus>(QR_STATUS.WAITING);
  const userInfo = ref<UserInfo>({
    avatarUrl: "",
    nickname: "",
  });
  const intervalControls = shallowRef<Pausable | null>(null);
  const userStore = useUserStore();

  const fetchQrCode = async (): Promise<QrCodeResult> => {
    let qrimg = "",
      unikey = "";
    const { data: qrKeyRes } = await generateQrKey();
    if (qrKeyRes.value?.data?.unikey) {
      const { data: qrCodeRes } = await generateQrCode(qrKeyRes.value.data.unikey);
      unikey = qrKeyRes.value.data.unikey;
      qrimg = qrCodeRes.value?.data?.qrimg || "";
    }
    return { qrimg, unikey };
  };

  const fetchQrCodeStatus = async (): Promise<void> => {
    const { data: qrCodeStatusRes } = await checkQrCodeStatus(uniKey.value);
    const newStatus = qrCodeStatusRes.value?.code || QR_STATUS.WAITING;
    qrCodeStatus.value = newStatus;
    if (newStatus === QR_STATUS.EXPIRED) {
      stopPolling();
      return;
    }
    if (newStatus === QR_STATUS.CONFIRMING) {
      userInfo.value.avatarUrl = qrCodeStatusRes.value?.avatarUrl || "";
      userInfo.value.nickname = qrCodeStatusRes.value?.nickname || "";
    }
    if (newStatus === QR_STATUS.SUCCESS) {
      await fetchAccount();
      stopPolling();
      return;
    }
  };

  const startPolling = () => {
    if (intervalControls.value) {
      intervalControls.value.pause();
    }

    const { pause, resume, isActive } = useIntervalFn(fetchQrCodeStatus, 2000);

    intervalControls.value = { pause, resume, isActive };
  };

  const stopPolling = () => {
    if (intervalControls.value) {
      intervalControls.value.pause();
      intervalControls.value = null;
    }
  };

  const refreshQrCode = async () => {
    const { qrimg, unikey } = await fetchQrCode();
    qrCodeImg.value = qrimg;
    uniKey.value = unikey;
    qrCodeStatus.value = QR_STATUS.WAITING;
    startPolling();
  };

  const fetchAccount = async () => {
    const { data: accountRes } = await getUserAccount();
    if (accountRes.value?.profile) {
      const accountInfo = accountRes.value.profile;
      userStore.login({ ...userInfo.value, ...accountInfo, isLogin: true });
    } else {
      userStore.logout();
    }
  };

  onUnmounted(() => {
    stopPolling();
  });

  return {
    qrCodeImg,
    qrCodeStatus,
    intervalControls,
    fetchQrCodeStatus,
    stopPolling,
    refreshQrCode,
  };
}
