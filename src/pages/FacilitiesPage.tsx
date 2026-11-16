import { Accessibility, Baby, CircleHelp, LayoutGrid, Luggage, Car, ArrowUpDown, PersonStanding } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { DemoNotice, PageHeading } from "../components/ui/Common";
import { directionLink, facilityKinds, facilityPoints, floorLabel } from "../data/visitorJourney";

const icons = [PersonStanding, Baby, Luggage, ArrowUpDown, CircleHelp, Accessibility, Car, LayoutGrid];
const floors = ["all", "0", "1", "2", "3"];

export default function FacilitiesPage() {
  const [params, setParams] = useSearchParams();
  const category = facilityKinds.find(([id]) => id === params.get("selected"))?.[0] ?? "all";
  const floor = floors.find((item) => item === params.get("floor")) ?? "all";
  const results = facilityPoints.filter((point) =>
    (category === "all" || category === point.id) && (floor === "all" || floor === String(point.floor)));
  return <div className="inner-page">
    <PageHeading eyebrow="LITTLE THINGS, BETTER VISITS" title="安心逛，也要方便逛" description="按类型和楼层查找便民设施。" />
    <DemoNotice>以下为模拟点位。真实位置、开放时间与费用待核实。</DemoNotice>
    <div className="visitor-facilities" aria-label="设施类型">
      {facilityKinds.map(([id, name], index) => {
        const Icon = icons[index];
        return <button key={id} className={`facility-card ${category === id ? "selected" : ""}`}
          aria-pressed={category === id} onClick={() => setParams({ selected: id, floor: "all" })}>
          <span className="quick-icon green"><Icon size={21} /></span><span>{name}</span>
        </button>;
      })}
    </div>
    <label className="visitor-filter">楼层
      <select value={floor} onChange={(event) => setParams({ selected: category, floor: event.target.value })}>
        {floors.map((item) => <option key={item} value={item}>{item === "all" ? "全部楼层" : floorLabel(Number(item))}</option>)}
      </select>
    </label>
    <div className="visitor-list" aria-live="polite">
      {results.length === 0 && <p>该楼层没有符合条件的示例点位。</p>}
      {results.map((point) => <article key={point.id} className="info-panel visitor-panel">
        <h2>{point.name} <span className="pill">示例点位</span></h2>
        <p>{floorLabel(point.floor)} · {point.landmark}</p>
        <details><summary>服务详情</summary><p>开放时间、费用及使用条件待确认。</p></details>
        <Link className="secondary-button" to={directionLink(point.id)}>怎么去</Link>
      </article>)}
    </div>
  </div>;
}
