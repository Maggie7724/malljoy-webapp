import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";

export default function JourneyCard() {
  return (
    <section className="journey-card" aria-labelledby="journey-title">
      <div className="journey-copy">
        <span className="journey-kicker">
          <Sparkles size={15} /> 悦逛探索助手 <span>偏好原型</span>
        </span>
        <h2 id="journey-title">
          为你定制
          <br className="desktop-break" />
          一段美好旅程
        </h2>
        <p>
          根据时间、兴趣和同行伙伴，
          <br />
          规划你的专属探索路线。
        </p>
        <Link to="/plan" className="primary-button">
          开始规划我的旅程 <ArrowRight size={18} />
        </Link>
        <span className="journey-disclaimer">
          当前可体验偏好输入，推荐引擎开发中
        </span>
      </div>
      <figure className="assistant-figure">
        <img
          src="/brand/malljoy-assistant.png"
          width="1254"
          height="1254"
          alt="悦逛 AI 形象：带着橙色定位标记、手持地图的微笑伙伴"
          fetchPriority="high"
        />
        <figcaption>少些找路，多些发现</figcaption>
      </figure>
    </section>
  );
}
