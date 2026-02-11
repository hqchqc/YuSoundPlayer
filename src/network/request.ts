import { createFetch } from "@vueuse/core";

const useYlFetch = createFetch({
  baseUrl: "/v1",
  options: {
    async beforeFetch({ url, options }) {
      // 1.对 POST 方法拼接时间戳
      if (options.method?.toUpperCase() === "POST") {
        const timestamp = new Date().getTime();
        const separator = url.includes("?") ? "&" : "?";
        url = `${url}${separator}timestamp=${timestamp}`;
      }

      return { url, options };
    },
  },
  fetchOptions: {
    credentials: "include",
    mode: "cors",
  },
});

export default useYlFetch;
