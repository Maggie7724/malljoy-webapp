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
          <Map size={14} /> 导览功能筹备中
        </span>
      </div>
      <DemoNotice>
        这是概念插画，非真实楼层地图。尚未接入室内定位或路径规划，请以商场现场导视为准。
      </DemoNotice>
      <div className="info-panel">
        <h2>从这里开始探索</h2>
        <p>
          第一版可以查看示例店铺与主题路线。真实导览将在取得官方楼层图、店铺坐标及通行数据后开发。
        </p>
        <Link className="info-row" to="/search">
          <span>
            <Search size={18} /> 搜索示例目的地
          </span>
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
