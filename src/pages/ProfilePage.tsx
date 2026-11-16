import FavoriteButton from "../components/journey/FavoriteButton";
import { places } from "../data/demo";
import { moveStop, removeStop, toggleVisited, useJourney } from "../data/journeyStorage";
import { directionLink } from "../data/visitorJourney";
import { Compass, Heart, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import { PageHeading } from "../components/ui/Common";

export default function ProfilePage() {
  const { favorites, stops } = useJourney();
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
        <h2>我的收藏</h2>
        {favorites.length === 0 && <p>收藏感兴趣的店铺，就能在这里找到它。</p>}
        <ul className="visitor-list">
          {places.filter((place) => favorites.includes(place.id)).map((place) => <li key={place.id}>
            <Link className="text-link" to={`/places/${place.id}`}>{place.name}</Link>
            <FavoriteButton id={place.id} name={place.name} />
          </li>)}
        </ul>
        <Link className="primary-button" to="/discover">
          先去发现好去处
        </Link>
      </div>
      <section className="info-panel visitor-panel">
        <h2>我的行程</h2>
        {stops.length === 0 && <p>从店铺详情添加地点，或保存推荐行程。</p>}
        <ol className="visitor-steps">
          {stops.map((stop, index) => {
            const place = places.find((item) => item.id === stop.id);
            return <li key={stop.id}>
              <Link className="text-link" to={`/places/${stop.id}`}>{place?.name}</Link>
              <label className="visitor-check">
                <input type="checkbox" checked={stop.visited} onChange={() => toggleVisited(stop.id)} /> 已到访
              </label>
              <div className="visitor-actions">
                <button className="secondary-button" disabled={index === 0} onClick={() => moveStop(index, -1)}>上移</button>
                <button className="secondary-button" disabled={index === stops.length - 1} onClick={() => moveStop(index, 1)}>下移</button>
                <button className="secondary-button" onClick={() => removeStop(stop.id)}>移除</button>
                <Link className="secondary-button" to={directionLink(stop.id)}>怎么去</Link>
              </div>
            </li>;
          })}
        </ol>
        <Link className="text-link" to="/plan">规划我的旅程</Link>
      </section>
      <div className="privacy-note">
        <ShieldCheck size={18} />
        <p>
          收藏和行程保存在当前浏览器。
          <br />
          Venuvia 悦境科技 · 少些找路，多些发现
        </p>
      </div>
    </div>
  );
}
