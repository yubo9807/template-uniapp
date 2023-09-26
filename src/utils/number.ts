/**
 * 生成随机数
 * @param max 最大值（取不到，只可取正整数）
 * @param min 最小值
 */
export function randomNum(min: number, max: number) {
  return ~~(Math.random() * (max - min) + min);
}
