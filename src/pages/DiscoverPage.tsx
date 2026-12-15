import FavoriteButton from "../components/journey/FavoriteButton";
import { useSearchParams } from "react-router";
import { DemoNotice, PageHeading, PlaceCard } from "../components/ui/Common";
import { mallRepository } from "../data/repository";

const categories = ["全部", "餐饮", "生活方式", "体验"];
export default function DiscoverPage() {
  const [params, setParams] = useSearchParams();
  const category = categories.includes(params.get("category") ?? "")
    ? params.get("category")!
    : "全部";
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="A LITTLE DISCOVERY"
        title="好去处，慢慢发现"
        description="不用赶路，让心动带你去下一站。"
      />
      <div className="filter-tabs" aria-label="店铺分类">
        {categories.map((item) => (
          <button
            key={item}
            aria-pressed={category === item}
            className={category === item ? "selected" : ""}
            onClick={() => setParams(item === "全部" ? {} : { category: item })}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="place-grid">
        {mallRepository.searchPlaceCards("", category).map((place) => (
          <div className="visitor-card" key={place.id}>
            <PlaceCard place={place} />
            <FavoriteButton id={place.id} name={place.name} />
          </div>
        ))}
      </div>
      <DemoNotice>
        以上为虚构商户及概念插画，用于展示产品体验，不代表实际入驻商户。
      </DemoNotice>
    </div>
  );
}
