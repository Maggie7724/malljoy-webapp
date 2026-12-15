// 首版公共结构；接入真实数据前需要团队确认字段与迁移方案。
export type Category = "餐饮" | "生活方式" | "体验";
export interface Place {
  id: string;
  name: string;
  category: Category;
  description: string;
  floor: string;
  tags: string[];
  visual: "cafe" | "botanical" | "gallery";
  isDemo: true;
}
export interface Facility {
  id: string;
  name: string;
  description: string;
  isDemo: true;
}
