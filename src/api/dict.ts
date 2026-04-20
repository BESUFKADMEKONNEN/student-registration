import request from "./request";

const API = { getDictItemsUrl: "/sys/dict/getDictItems/" };

export function getDictItems(dictCode: string) {
  return request.get(`${API}${dictCode}`);
}
