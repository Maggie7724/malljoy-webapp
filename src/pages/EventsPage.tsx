import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { PlaceArtwork } from "../components/ui/Artwork";
import { DemoNotice, PageHeading } from "../components/ui/Common";
import DataStatusBadge from "../components/ui/DataStatusBadge";
import { mallRepository } from "../data/repository";

export default function EventsPage() {
  const event = mallRepository.getEventPreviews()[0];
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="SOMETHING NEW AROUND THE CORNER"
        title="新鲜感，即将发生"
        description="为每次到访，留一点意料之外。"
      />
      <div className="event-preview">
        <PlaceArtwork visual="gallery" />
        <div>
          <span className="pill">
            <Sparkles size={13} />{" "}
            <DataStatusBadge status={event.verificationStatus} className="" /> ·
            界面预览
          </span>
          <h2>{event.name}</h2>
          <p>{event.description}</p>
          <p className="muted">时间、地点、参与方式：待官方数据接入</p>
        </div>
      </div>
      <DemoNotice>
        本卡片不是实际活动公告，不提供报名。真实活动须经商场确认并注明来源后发布。
      </DemoNotice>
      <div className="info-panel">
        <h2>等待新鲜事的同时</h2>
        <p>先逛逛示例体验空间，看看悦逛将如何帮你发现商场里的新灵感。</p>
        <Link className="text-link" to="/discover?category=体验">
          探索体验空间 <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
