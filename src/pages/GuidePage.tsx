import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { Link, useSearchParams } from "react-router";

export default function GuidePage() {
  const [params, setParams] = useSearchParams();
  const wuxi = params.get("mall") === "wuxi";
  const url = wuxi ? "./HAPPYMALL.html" : "./guide3d.html";
  const title = wuxi ? "无锡 HAPPYMALL" : "上海正大广场";
  return (
    <div className="inner-page">
      <div className="filter-tabs" role="group" aria-label="选择商场">
        <button className={wuxi ? "" : "selected"} aria-pressed={!wuxi}
          onClick={() => setParams({})}>上海正大广场</button>
        <button className={wuxi ? "selected" : ""} aria-pressed={wuxi}
          onClick={() => setParams({ mall: "wuxi" })}>无锡 HAPPYMALL</button>
      </div>
      {wuxi && <p>筹开规划演示 · 铺位以初步方案为准，设施、路线和客流均为模拟，仅供体验。</p>}
      <iframe
        className="mall-guide-frame"
        title={title + " 3D 导览、模拟客流及悦逛助手"}
        src={url}
      />
      <a className="info-row" href={url} target="_blank" rel="noopener">
        在新页面打开{title}导览 <ArrowUpRight size={18} />
      </a>
      {!wuxi && <div className="info-panel">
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
      </div>}
    </div>
  );
}
