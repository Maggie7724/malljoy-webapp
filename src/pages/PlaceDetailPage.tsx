import { ArrowRight, MapPin } from "lucide-react";
import { Link, useParams } from "react-router";
import { PlaceArtwork } from "../components/ui/Artwork";
import { DemoNotice, PageHeading } from "../components/ui/Common";
import { mallRepository } from "../data/repository";
import NotFoundPage from "./NotFoundPage";

export default function PlaceDetailPage() {
  const places = mallRepository.getPlaceCards();
  const { id } = useParams();
  const place = places.find((item) => item.id === id);
  if (!place) return <NotFoundPage />;
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="DEMO DISCOVERY"
        title={place.name}
        description={`${place.category} · 虚构商户示例`}
      />
      <div className="detail-art">
        <PlaceArtwork visual={place.visual} />
      </div>
      <div className="detail-tags">
        {place.tags.map((tag) => (
          <span className="pill" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="info-panel">
        <h2>给探索一点新灵感</h2>
        <p>{place.description}</p>
        <p className="floor-label">
          <MapPin size={17} />
          {place.floor}（非实际位置）
        </p>
        <p>营业时间、店铺地址及联系方式尚未核实，不提供到店指引。</p>
        <Link className="text-link" to="/guide">
          了解导览功能 <ArrowRight size={16} />
        </Link>
      </div>
      <DemoNotice>
        名称、文案、楼层及插画全部用于演示，不构成真实商户推荐。
      </DemoNotice>
    </div>
  );
}
