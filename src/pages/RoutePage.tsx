import { ArrowUpRight, Compass } from "lucide-react";
import { Link } from "react-router";
import { DemoNotice, PageHeading } from "../components/ui/Common";
import { mallRepository } from "../data/repository";

export default function RoutePage() {
  const places = mallRepository.getPlaceCards();
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="TAKE THE SCENIC ROUTE"
        title="给自己，一场慢漫游"
        description="一杯咖啡、一抹绿意、一段光影。让发现自然发生。"
      />
      <div className="route-intro">
        <Compass size={32} />
        <div>
          <strong>3 个示例探索点</strong>
          <p>主题内容顺序 · 非真实导航路线</p>
        </div>
      </div>
      <ol className="route-stops">
        {places.map((place, index) => (
          <li key={place.id}>
            <span className="stop-number">0{index + 1}</span>
            <Link to={`/places/${place.id}`}>
              <span className="eyebrow">{place.category} · 模拟数据</span>
              <h2>{place.name}</h2>
              <p>{place.description}</p>
              <span className="text-link">
                查看示例 <ArrowUpRight size={16} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <DemoNotice>
        本路线仅演示推荐内容的展示方式，不含距离、步行时间、实时定位或真实路径规划。
      </DemoNotice>
    </div>
  );
}
