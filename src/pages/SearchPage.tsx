import { Search, SearchX, X } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { DemoNotice, PageHeading, PlaceCard } from "../components/ui/Common";
import { facilityKinds } from "../data/visitorJourney";
import { mallRepository } from "../data/repository";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const matches = mallRepository.searchPlaceCards(query);
  const facilities = facilityKinds.filter(([id]) => id !== "all").map(([id, name]) => ({ id, name }));
  const facilityMatches = query.trim()
    ? facilities.filter((item) => item.name.includes(query.trim()))
    : [];
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="FIND YOUR NEXT STOP"
        title="想去哪里逛逛？"
        description="从一个关键词开始，发现下一站灵感。"
      />
      <form
        className="search-form"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <Search size={21} />
        <input
          autoFocus
          aria-label="搜索店铺、餐厅、设施、活动"
          placeholder="搜索店铺、餐厅、设施、活动"
          value={query}
          onChange={(event) =>
            setParams(event.target.value ? { q: event.target.value } : {}, {
              replace: true,
            })
          }
        />
        {query && (
          <button
            type="button"
            aria-label="清空搜索"
            onClick={() => setParams({}, { replace: true })}
          >
            <X size={18} />
          </button>
        )}
      </form>
      <div className="search-hints">
        <span>试试搜索</span>
        {["咖啡", "植物", "艺术", "行李寄存"].map((word) => (
          <button
            key={word}
            onClick={() => setParams({ q: word }, { replace: true })}
          >
            {word}
          </button>
        ))}
      </div>
      <DemoNotice>
        当前支持模拟店铺和设施类型搜索；活动请查看活动快闪预览。
      </DemoNotice>
      <p className="result-count" role="status" aria-live="polite">
        {query.trim()
          ? `“${query.trim()}” · ${matches.length + facilityMatches.length} 个演示结果`
          : "全部示例店铺 · 3 个探索灵感"}
      </p>
      <div className="place-grid">
        {matches.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
      {facilityMatches.map((item) => (
        <Link
          className="info-row"
          to={`/facilities?selected=${item.id}`}
          key={item.id}
        >
          <strong>{item.name}</strong>
          <span>查看设施预览 →</span>
        </Link>
      ))}
      {matches.length + facilityMatches.length === 0 && (
        <div className="empty-state">
          <SearchX size={36} />
          <h2>还没有找到这个灵感</h2>
          <p>试试“咖啡”“植物”或“艺术”。真实商场数据接入后，会有更多选择。</p>
          <Link className="primary-button" to="/events">
            查看活动预览
          </Link>
        </div>
      )}
    </div>
  );
}
