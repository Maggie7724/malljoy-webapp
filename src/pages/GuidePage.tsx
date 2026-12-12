import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { Link } from "react-router";

export default function GuidePage() {
  return (
    <div className="inner-page">
      <iframe
        className="mall-guide-frame"
        title="正大广场 3D 导览、模拟客流及悦逛助手"
        src="./guide3d.html"
      />
      <a className="info-row" href="./guide3d.html" target="_blank" rel="noopener">
        在新页面打开立体导览 <ArrowUpRight size={18} />
      </a>
      <div className="info-panel">
        <h2>从这里开始探索</h2>
        <p>
          从店铺或设施详情点击「怎么去」，选择起点查看模拟路线。
        </p>
        <Link className="info-row" to="/search">
          <span>
            <Search size={18} /> 搜索示例目的地
          </span>
          <ArrowUpRight size={18} />
        </Link>
        <Link className="info-row" to="/facilities">
          <span><MapPin size={18} /> 查找便民设施</span>
          <ArrowUpRight size={18} />
        </Link>
        <Link className="info-row" to="/routes/leisure">
          <span>
            <MapPin size={18} /> 看看慢漫游演示路线
          </span>
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>
  );
}
