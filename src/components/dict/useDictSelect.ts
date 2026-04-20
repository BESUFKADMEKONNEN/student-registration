// src/composables/useDict.ts
import { ref, computed } from "vue";
import request from "@/api/request";
import { debounce } from "lodash-es";

export function useDict(props: any) {
  const options = ref<any[]>([]);
  const loading = ref(false);
  const hasMore = ref(true);

  let pageNo = 1;
  let currentKeyword = "";

  const isDictTable = computed(() => {
    return props.dict?.split(",").length >= 2;
  });

  // Load initial data
  const loadInitial = async () => {
    if (!props.dict) return;

    pageNo = 1;
    options.value = [];
    hasMore.value = true;

    if (!isDictTable.value) {
      // Normal dictionary
      const res = await request.get(`/sys/dict/getDictItems/${props.dict}`);
      options.value =
        res.data.result?.map((item: any) => ({
          label: item.text,
          value: item.value,
        })) || [];
    } else {
      // Table dictionary (async + pagination)
      fetchData("");
    }
  };

  // Fetch data for table dict
  const fetchData = async (keyword = "", reset = false) => {
    if (!isDictTable.value) return;

    if (reset) {
      pageNo = 1;
      options.value = [];
      hasMore.value = true;
    }

    loading.value = true;
    currentKeyword = keyword;

    try {
      const res = await request.get(`/sys/dict/loadDict/${props.dict}`, {
        params: {
          keyword,
          pageNo,
          pageSize: props.pageSize || 10,
        },
      });

      const data = res.data?.result || res.data || [];

      if (data.length > 0) {
        const newOptions = data.map((item: any) => ({
          label: item.text,
          value: item.value,
        }));

        if (reset) {
          options.value = newOptions;
        } else {
          options.value.push(...newOptions);
        }
        pageNo++;
      } else {
        hasMore.value = false;
      }
    } finally {
      loading.value = false;
    }
  };

  const handleSearch = debounce((value: string) => {
    if (!isDictTable.value) return;
    fetchData(value, true);
  }, 400);

  const handleScroll = (e: any) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (
      scrollTop + clientHeight >= scrollHeight - 10 &&
      hasMore.value &&
      !loading.value
    ) {
      fetchData(currentKeyword);
    }
  };

  return {
    options,
    loading,
    isDictTable,
    loadInitial,
    handleSearch,
    handleScroll,
    fetchData,
  };
}
