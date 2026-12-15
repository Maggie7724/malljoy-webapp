import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { DemoNotice, PageHeading } from "../components/ui/Common";
import { destinations, entrances, facilityPoints, floorLabel } from "../data/visitorJourney";

const origins = [...entrances, ...facilityPoints];
export default function DirectionsPage() {
  const [params] = useSearchParams();
  const destination = destinations.find((item) => item.id === params.get("to"));
  const [startId, setStartId] = useState("");
  const [preferLift, setPreferLift] = useState(false);
  const start = origins.find((item) => item.id === startId);
  const transfer = preferLift || start?.floor === 0 || destination?.floor === 0 ? "中央电梯" : "中央扶梯";
  return <div className="inner-page">
    <PageHeading eyebrow="FIND YOUR WAY" title="怎么去" description={destination?.name ?? "先选择一个目的地"} />
    <DemoNotice>入口、楼层、地标和通道均为模拟，路线仅供交互演示。</DemoNotice>
    {!destination ? <Link className="primary-button" to="/facilities">选择设施</Link> :
      <section className="info-panel visitor-panel">
        <label>你的起点
          <select value={startId} onChange={(event) => setStartId(event.target.value)}>
            <option value="">请选择入口或设施</option>
            {origins.map((item) => <option key={item.id} value={item.id}>
              {item.name} · {floorLabel(item.floor)}
            </option>)}
          </select>
        </label>
        <label className="visitor-check"><input type="checkbox" checked={preferLift}
          onChange={(event) => setPreferLift(event.target.checked)} /> 优先乘电梯</label>
        <div aria-live="polite">
          {start && (start.id === destination.id ? <p>你已选择目的地作为起点。</p> :
            <ol className="visitor-steps">
              <li><strong>{floorLabel(start.floor)}</strong> 从{start.name}出发，经{start.landmark}前往中央大厅。</li>
              {start.floor !== destination.floor && <li>搭乘{transfer}前往 <strong>{floorLabel(destination.floor)}</strong>。</li>}
              <li><strong>{floorLabel(destination.floor)}</strong> 前往{destination.landmark}，找到{destination.name}。</li>
            </ol>)}
        </div>
      </section>}
  </div>;
}
