import { ArrowRight, Compass } from "lucide-react";
import { Link } from "react-router";

/** 原有三站演示路线保留为独立入口，不冒充偏好生成的结果。 */
export default function RouteTeaser() {
  return (
    <Link to="/routes/leisure" className="route-card">
      <span className="route-emblem">
        <Compass size={28} strokeWidth={1.6} />
      </span>
      <div className="route-copy">
        <span className="pill">固定演示路线 · 非个性化推荐</span>
        <h3>给自己，一场慢漫游</h3>
        <p>咖啡香气 → 绿意灵感 → 光影时刻</p>
        <span className="text-link">
          查看 3 个示例探索点 <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
}
