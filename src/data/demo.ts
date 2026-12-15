import type { Facility, Place } from "../types";

// 以下名称、楼层、内容均为虚构演示，不代表正大广场实际商户或设施。
export const places: Place[] = [
  {
    id: "slow-coffee",
    name: "慢一点咖啡",
    category: "餐饮",
    description: "让咖啡香成为旅途的小小停顿，给自己留一段放空时间。",
    floor: "示例 L2",
    tags: ["咖啡", "甜点", "休憩"],
    visual: "cafe",
    isDemo: true,
  },
  {
    id: "green-room",
    name: "绿意生活研究所",
    category: "生活方式",
    description: "在植物与日常小物之间，寻找属于你的生活灵感。",
    floor: "示例 L3",
    tags: ["植物", "设计", "生活方式"],
    visual: "botanical",
    isDemo: true,
  },
  {
    id: "light-studio",
    name: "光影漫游空间",
    category: "体验",
    description: "走进色彩与光影构成的想象空间，收藏一刻新鲜感。",
    floor: "示例 L4",
    tags: ["艺术", "展览", "拍照"],
    visual: "gallery",
    isDemo: true,
  },
];

export const facilities: Facility[] = [
  {
    id: "restroom",
    name: "洗手间",
    description: "后续提供楼层、无障碍设施与位置指引。",
    isDemo: true,
  },
  {
    id: "baby",
    name: "母婴室",
    description: "后续展示位置、开放时间与服务说明。",
    isDemo: true,
  },
  {
    id: "service",
    name: "服务台",
    description: "后续提供官方服务台位置与咨询方式。",
    isDemo: true,
  },
  {
    id: "accessibility",
    name: "无障碍设施",
    description: "后续补充无障碍电梯与通行信息。",
    isDemo: true,
  },
];

// 搜索只依赖数据，不依赖页面，方便未来替换成数据库查询。
export function searchPlaces(query: string, category = "全部"): Place[] {
  const keyword = query.trim().toLocaleLowerCase("zh-CN");
  return places.filter(
    (place) =>
      (category === "全部" || place.category === category) &&
      [place.name, place.category, place.description, ...place.tags]
        .join(" ")
        .toLocaleLowerCase("zh-CN")
        .includes(keyword),
  );
}
