import { ArrowUpRight, Map, MapPin, Search } from "lucide-react";
import { Link } from "react-router";
import { MallArtwork } from "../components/ui/Artwork";
import { DemoNotice, PageHeading } from "../components/ui/Common";

export default function GuidePage() {
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="MAKE ROOM FOR EXPLORING"
        title="目的地，轻松找到"
        description="把找路的时间，留给更多美好发现。"
      />
      <div className="guide-preview">
        <MallArtwork />
        <span className="pill">
          <Map size={14} /> 模拟找路体验
        </span>
      </div>
      <DemoNotice>
        这是概念插画，非真实楼层地图。当前提供模拟分步路线，尚未接入室内定位，请以商场现场导视为准。
      </DemoNotice>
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
