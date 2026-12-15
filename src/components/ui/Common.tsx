import { ArrowLeft, ArrowUpRight, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router";
import type { ReactNode } from "react";
import type { Place } from "../../types";
import { PlaceArtwork } from "./Artwork";
import DataStatusBadge from "./DataStatusBadge";

export function DemoNotice({
  children = "当前为体验预览，商户、活动、楼层及路线均为模拟数据。",
}: {
  children?: ReactNode;
}) {
  return (
    <div className="demo-notice">
      <Sparkles size={15} />
      <span>{children}</span>
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-heading">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> 返回首页
      </Link>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
export function SectionHeading({
  number,
  title,
  to,
  action = "查看全部",
}: {
  number: string;
  title: string;
  to?: string;
  action?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-number">{number}</span>
        <h2>{title}</h2>
      </div>
      {to && (
        <Link to={to}>
          {action}
          <ChevronRight size={15} />
        </Link>
      )}
    </div>
  );
}
export function PlaceCard({ place }: { place: Place }) {
  return (
    <Link className="place-card" to={`/places/${place.id}`}>
      <div className="place-image">
        <PlaceArtwork visual={place.visual} />
        <DataStatusBadge status="mock" className="image-badge" />
        <span className="image-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <div className="place-copy">
        <div className="place-meta">
          <span>{place.category}</span>
          <span>{place.floor}</span>
        </div>
        <h3>{place.name}</h3>
        <p>{place.tags.join(" · ")}</p>
      </div>
    </Link>
  );
}
