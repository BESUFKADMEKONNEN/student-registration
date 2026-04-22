import { ref, computed } from "vue";
import { debounce } from "lodash-es";
import request from "@/utils/http/request";

export function useDict(props: any) {
  const options = ref<any[]>([]);
  const loading = ref(false);
  const hasMore = ref(true);

  let pageNo = 1;
  let keyword = "";

  const isDictTable = computed(() => props.dict?.includes(","));

  const normalize = (item: any) => ({
    label: item.text ?? item.label ?? item.title,
    value: item.value,
  });

  // 🔥 helper: unwrap response safely
  const unwrap = (res: any) => {
    return res?.data ?? res?.result ?? res ?? [];
  };

  const loadInitial = async () => {
    if (!props.dict) return;

    pageNo = 1;
    options.value = [];
    hasMore.value = true;

    try {
      if (!isDictTable.value) {
        const res = await request.get(`/sys/dict/getDictItems/${props.dict}`);
        console.log("Dict loadInitial response:", res);
        const data = unwrap(res);

        options.value = Array.isArray(data) ? data.map(normalize) : [];
      } else {
        await fetchData("", true);
      }
    } catch (e) {
      console.error("Dict loadInitial error:", e);
    }
  };

  const fetchData = async (kw = "", reset = false) => {
    if (!isDictTable.value) return;

    loading.value = true;
    keyword = kw;

    if (reset) {
      pageNo = 1;
      options.value = [];
      hasMore.value = true;
    }

    try {
      const res = await request.get(`/sys/dict/loadDict/${props.dict}`, {
        params: {
          keyword: kw,
          pageNo,
          pageSize: props.pageSize || 10,
        },
      });
      console.log("Dict fetchData response:", res);
      const data = unwrap(res);

      if (Array.isArray(data) && data.length > 0) {
        options.value = [...options.value, ...data.map(normalize)];
        pageNo++;
      } else {
        hasMore.value = false;
      }
    } catch (e) {
      console.error("Dict fetch error:", e);
      hasMore.value = false;
    } finally {
      loading.value = false;
    }
  };

  const handleSearch = debounce((val: string) => {
    if (!isDictTable.value) return;
    fetchData(val, true);
  }, 400);

  const handleScroll = (e: any) => {
    const el = e?.target;
    if (!el) return;

    const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;

    if (nearBottom && hasMore.value && !loading.value) {
      fetchData(keyword);
    }
  };

  return {
    options,
    loading,
    isDictTable,
    loadInitial,
    handleSearch,
    handleScroll,
  };
}
