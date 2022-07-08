import { AnyObj } from "@/utils/type";
import request from "./request";

export async function api_sigIn(data: AnyObj) {
  return request({
    url: '/api/v1/wechat/login',
    method: 'POST',
    data,
  })
}