import { Compass, Heart, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import { PageHeading } from "../components/ui/Common";

export default function ProfilePage() {
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="YOUR LITTLE CORNER"
        title="每一次发现，都属于你"
        description="欢迎你，今天的城市探索家。"
      />
      <div className="profile-card">
        <span className="avatar">
          <Compass size={33} />
        </span>
        <h2>你好，探索家</h2>
        <p>游客体验模式 · 无需登录</p>
        <span className="pill">MallJoy 悦逛 · 体验预览 v0.1</span>
      </div>
      <div className="info-panel">
        <Heart size={24} />
        <h2>你的灵感收藏夹，正在准备中</h2>
        <p>未来可在这里收藏心动店铺与主题路线。当前版本暂不保存个人数据。</p>
        <Link className="primary-button" to="/discover">
          先去发现好去处
        </Link>
      </div>
      <div className="privacy-note">
        <ShieldCheck size={18} />
        <p>
          本版不请求定位、不收集账户信息、不接入支付。
          <br />
          Venuvia 悦境科技 · 少些找路，多些发现
        </p>
      </div>
    </div>
  );
}
