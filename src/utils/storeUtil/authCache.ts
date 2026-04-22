// utils/authCache.ts
export const setAuthCache = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getAuthCache = (key: string) => {
  const val = localStorage.getItem(key);
  return val ? JSON.parse(val) : null;
};
