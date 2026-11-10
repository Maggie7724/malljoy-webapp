import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router";
import JourneyCard from "../components/journey/JourneyCard";
import RouteTeaser from "../components/journey/RouteTeaser";
import QuickExplore from "../components/home/QuickExplore";
import { DemoNotice, PlaceCard, SectionHeading } from "../components/ui/Common";
import { mallRepository } from "../data/repository";

export default function HomePage() {
  const places = mallRepository.getPlaceCards();
  return (
    <div className="home-page">
      <section className="welcome" aria-labelledby="welcome-title">
        <p className="eyebrow">A LITTLE CURIOSITY. A NEW DISCOVERY.</p>
        <h1 id="welcome-title">
          今天，想发现什么<span>？</span>
        </h1>
        <p>你的商场探索，从这里开始。</p>
      </section>
      <Link to="/search" className="search-entry">
        <Search size={21} />
        <span>搜索店铺、餐厅、设施或活动</span>
        <span className="search-key">
          去发现 <ArrowRight size={14} />
        </span>
      </Link>
      <JourneyCard />
      <QuickExplore />
      <section className="discover-section">
        <SectionHeading number="01" title="发现好去处" to="/discover" />
        <p className="section-description">
          为好奇心，留一点自由探索的时间。<span>精选演示 · 非真实商户</span>
        </p>
        <div className="place-grid">
          {places.map((place) => (
            <PlaceCard place={place} key={place.id} />
          ))}
        </div>
      </section>
      <section className="route-section">
        <SectionHeading number="02" title="漫游灵感" />
        <RouteTeaser />
      </section>
      <DemoNotice />
    </div>
  );
}
