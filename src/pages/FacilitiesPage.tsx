import {
  Accessibility,
  Baby,
  CircleHelp,
  Info,
  PersonStanding,
} from "lucide-react";
import { useSearchParams } from "react-router";
import { DemoNotice, PageHeading } from "../components/ui/Common";
import { mallRepository } from "../data/repository";

const icons = [PersonStanding, Baby, CircleHelp, Accessibility];
export default function FacilitiesPage() {
  const facilities = mallRepository.getFacilityCards();
  const [params, setParams] = useSearchParams();
  const selected = facilities.find(
    (item) => item.id === params.get("selected"),
  );
  return (
    <div className="inner-page">
      <PageHeading
        eyebrow="LITTLE THINGS, BETTER VISITS"
        title="安心逛，也要方便逛"
        description="把旅途中的小需求，放在心上。"
      />
      <DemoNotice>
        以下仅展示设施类型示例，实际位置、楼层和服务状态待商场确认。
      </DemoNotice>
      <div className="facility-grid">
        {facilities.map((item, index) => {
          const Icon = icons[index];
          return (
            <button
              className={`facility-card ${selected?.id === item.id ? "selected" : ""}`}
              aria-pressed={selected?.id === item.id}
              onClick={() =>
                setParams({ selected: item.id }, { replace: true })
              }
              key={item.id}
            >
              <span className="quick-icon green">
                <Icon size={25} />
              </span>
              <h2>{item.name}</h2>
              <p>查看服务预览 →</p>
            </button>
          );
        })}
      </div>
      <div className="info-panel" role="status">
        <Info size={22} />
        <h2>
          {selected
            ? `${selected.name} · 类型示例`
            : "选择一项设施，了解后续服务"}
        </h2>
        <p>
          {selected
            ? selected.description
            : "第一版不提供未经核实的设施位置。现场需要帮助时，请参考商场导视或咨询工作人员。"}
        </p>
        {selected && <p>当前未接入真实位置数据，暂不能导航。</p>}
      </div>
    </div>
  );
}
