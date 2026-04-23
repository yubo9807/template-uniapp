import { AnyObj } from "@/utils/type";
import request from "./request";

export async function api_test(data: AnyObj) {
  return request({
    url: '/basic/api/file/catalog',
    method: 'GET',
    data,
  })
}