<template>
  <a-select
    v-model:value="innerValue"
    show-search
    allow-clear
    :filter-option="!isDictTable"
    :options="options"
    :placeholder="placeholder"
    :loading="loading"
    @search="handleSearch"
    @change="handleChange"
    @popupScroll="handleScroll"
    :mode="multiple ? 'multiple' : undefined"
  />
</template>

<script setup lang="ts">
  import { ref, watch } from "vue";
  import { useDict } from "./useDictSelect";

  const props = defineProps({
    modelValue: [String, Number, Array],
    dict: String,
    placeholder: String,
    pageSize: { type: Number, default: 10 },
    multiple: { type: Boolean, default: false },
  });

  const emit = defineEmits(["update:modelValue", "change"]);

  const innerValue = ref(props.modelValue);

  const {
    options,
    loading,
    isDictTable,
    loadInitial,
    handleSearch,
    handleScroll,
  } = useDict(props);

  watch(
    () => props.modelValue,
    (val) => {
      innerValue.value = val;
    },
  );

  const handleChange = (val: any) => {
    innerValue.value = val;
    emit("update:modelValue", val);
    emit("change", val);
  };

  watch(
    () => props.dict,
    () => loadInitial(),
    { immediate: true },
  );
</script>
