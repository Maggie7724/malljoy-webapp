import { places } from "./demo";

// 点位、楼层和时间均为虚构演示数据。
export const facilityKinds = [
  ["restroom", "洗手间"], ["baby", "母婴室"], ["luggage", "行李寄存"],
  ["lift", "电梯"], ["service", "服务台"], ["accessibility", "无障碍设施"],
  ["parking", "停车"], ["all", "全部设施"],
] as const;

export const entrances = [
  { id: "north", name: "北入口", floor: 1, landmark: "北侧大厅" },
  { id: "parking-entry", name: "停车区入口", floor: 0, landmark: "停车区大厅" },
];

export const facilityPoints = [
  { id: "restroom", name: "洗手间", floor: 2, landmark: "咖啡店旁" },
  { id: "baby", name: "母婴室", floor: 3, landmark: "三楼电梯厅旁" },
  { id: "luggage", name: "行李寄存点", floor: 1, landmark: "服务台旁" },
  { id: "lift", name: "中央电梯", floor: 1, landmark: "中央大厅" },
  { id: "service", name: "服务台", floor: 1, landmark: "北侧大厅旁" },
  { id: "accessibility", name: "无障碍洗手间", floor: 2, landmark: "二楼电梯厅旁" },
  { id: "parking", name: "停车区", floor: 0, landmark: "停车区大厅旁" },
];

export const destinations = [
  ...facilityPoints,
  ...places.map((place, index) => ({
    id: place.id, name: place.name, floor: index + 2, landmark: "中央大厅外侧走廊",
  })),
];

export function floorLabel(floor: number) {
  return floor === 0 ? "B1" : `L${floor}`;
}

export function directionLink(id: string) {
  return `/directions?to=${encodeURIComponent(id)}`;
}

const experiences = [
  { id: "slow-coffee", interests: ["餐饮咖啡", "轻松休憩"], minutes: 12 },
  { id: "green-room", interests: ["生活方式", "轻松休憩"], minutes: 10 },
  { id: "light-studio", interests: ["艺术体验"], minutes: 14 },
];

export function recommend(duration: string, interests: string[], companion: string) {
  const budget = duration === "30 分钟" ? 30 : duration === "1 小时" ? 60 : 120;
  const preferred = companion === "亲子同行" ? "light-studio" :
    companion === "一个人" ? "slow-coffee" : "green-room";
  const ranked = experiences.map((stop) => {
    const matches = stop.interests.filter((interest) => interests.includes(interest));
    const companionMatch = stop.id === preferred;
    return {
      ...stop,
      score: matches.length * 3 + Number(companionMatch),
      reason: matches.length ? `符合你的兴趣：${matches.join("、")}` :
        companionMatch ? `适合「${companion}」的示例补充站` : "用于补充体验的示例停留点",
    };
  }).sort((a, b) => b.score - a.score);
  let remaining = budget;
  return ranked.filter((stop) => {
    const cost = stop.minutes + 3;
    if (cost > remaining) return false;
    remaining -= cost;
    return true;
  });
}
