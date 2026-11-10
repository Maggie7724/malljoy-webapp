import { Accessibility, Map, Store, Ticket } from "lucide-react";
import { Link } from "react-router";

const shortcuts = [
  {
    name: "智能导览",
    sub: "找路更轻松",
    to: "/guide",
    icon: Map,
    tone: "mint",
  },
  {
    name: "探索店铺",
    sub: "遇见心动好店",
    to: "/discover",
    icon: Store,
    tone: "orange",
  },
  {
    name: "活动快闪",
    sub: "发现新鲜灵感",
    to: "/events",
    icon: Ticket,
    tone: "orange",
  },
  {
    name: "便民设施",
    sub: "照顾每个小需求",
    to: "/facilities",
    icon: Accessibility,
    tone: "mint",
  },
];

export default function QuickExplore() {
  return (
    <section className="quick-section" aria-labelledby="quick-title">
      <div className="section-heading">
        <div>
          <h2 id="quick-title">快捷探索</h2>
        </div>
        <span className="section-caption">想去哪里，轻轻一点</span>
      </div>
      <div className="quick-links" role="region" aria-label="快捷功能">
        {shortcuts.map(({ name, sub, to, icon: Icon, tone }) => (
          <Link to={to} key={to}>
            <span className={`quick-icon tone-${tone}`}>
              <Icon size={24} strokeWidth={1.8} />
            </span>
            <strong>{name}</strong>
            <small>{sub}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
