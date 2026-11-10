import { Compass } from "lucide-react";
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="empty-state not-found">
      <Compass size={48} />
      <p className="eyebrow">404 · A SMALL DETOUR</p>
      <h1>走岔一点，也没关系</h1>
      <p>这个页面暂时找不到了，回首页继续探索吧。</p>
      <Link className="primary-button" to="/">
        回到首页
      </Link>
    </div>
  );
}
