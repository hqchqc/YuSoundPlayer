import { ref, shallowRef } from "vue";
import { Pausable, useIntervalFn } from "@vueuse/core";
import { getSearchPlaceholder } from "../network/search";

export function useSearchPlaceholder() {
  const placeholder = ref("晚安");
  const intervalControls = shallowRef<Pausable | null>(null);

  const fetchSearchPlaceholder = async () => {
    const { data } = await getSearchPlaceholder();
    if (data.value?.data.showKeyword) {
      placeholder.value = data.value?.data.showKeyword;
    }
  };

  const startPolling = () => {
    if (intervalControls.value) {
      intervalControls.value.pause();
    }

    const { pause, resume, isActive } = useIntervalFn(fetchSearchPlaceholder, 30000, {
      immediateCallback: true,
    });
    intervalControls.value = { pause, resume, isActive };
  };

  const stopPolling = () => {
    if (intervalControls.value) {
      intervalControls.value.pause();
      intervalControls.value = null;
    }
  };

  return {
    placeholder,
    startPolling,
    stopPolling,
  };
}
