import { useState, type FormEvent } from "react";
import { ArrowRight, Check, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router";
import PreferenceGroup from "../components/journey/PreferenceGroup";
import RouteTeaser from "../components/journey/RouteTeaser";
import { DemoNotice, PageHeading } from "../components/ui/Common";

// 仅此功能的临时表单状态；不改变 Place、Facility 等公共数据结构。
const durations = ["30 分钟", "1 小时", "2 小时以上"];
const companions = ["一个人", "和朋友", "和伴侣", "亲子同行"];
const interests = ["餐饮咖啡", "生活方式", "艺术体验", "轻松休憩"];

export default function PlanPage() {
  const [duration, setDuration] = useState("1 小时");
  const [companion, setCompanion] = useState("一个人");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "餐饮咖啡",
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function reset() {
    setDuration("1 小时");
    setCompanion("一个人");
    setSelectedInterests(["餐饮咖啡"]);
    setSubmitted(false);
    setError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedInterests.length === 0) {
      setError("请至少选择一项兴趣，再预览偏好。");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="inner-page plan-page">
      <PageHeading
        eyebrow="ONE CONNECTED JOURNEY"
        title="把旅程，交给你的喜好"
        description="告诉悦逛你的节奏，先体验偏好设置。"
      />
      <DemoNotice>
        开发阶段 ·
        当前仅为偏好输入原型，不生成个性化路线。推荐引擎、真实地点匹配与导航尚未接入。
      </DemoNotice>
      <form
        className="plan-form"
        onSubmit={submit}
        onChange={() => {
          setSubmitted(false);
          setError("");
        }}
      >
        <div className="form-intro">
          <SlidersHorizontal size={19} />
          <span>按照你的节奏，选一选</span>
          <span className="pill">不上传、不保存</span>
        </div>
        <PreferenceGroup
          name="duration"
          number="01"
          title="这次想逛多久？"
          options={durations}
          selected={[duration]}
          onChange={(values) => setDuration(values[0])}
        />
        <PreferenceGroup
          name="interests"
          number="02"
          title="哪些发现让你心动？"
          hint="可多选，至少选择一项"
          options={interests}
          selected={selectedInterests}
          multiple
          onChange={setSelectedInterests}
        />
        <PreferenceGroup
          name="companion"
          number="03"
          title="今天和谁一起探索？"
          options={companions}
          selected={[companion]}
          onChange={(values) => setCompanion(values[0])}
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="submit" className="primary-button">
            预览我的偏好 <ArrowRight size={18} />
          </button>
          <button type="button" className="secondary-button" onClick={reset}>
            <RotateCcw size={16} /> 重置
          </button>
        </div>
        <p className="preference-hint">
          偏好仅在当前页面内生效，刷新或离开后会恢复默认设置。
        </p>
      </form>
      {submitted && (
        <section
          className="preference-summary"
          role="status"
          aria-live="polite"
          aria-labelledby="summary-title"
        >
          <span className="summary-icon">
            <Check size={22} />
          </span>
          <h2 id="summary-title">这是你选择的探索节奏</h2>
          <dl>
            <div>
              <dt>时间</dt>
              <dd>{duration}</dd>
            </div>
            <div>
              <dt>兴趣</dt>
              <dd>{selectedInterests.join("、")}</dd>
            </div>
            <div>
              <dt>同行</dt>
              <dd>{companion}</dd>
            </div>
          </dl>
          <p>
            偏好预览已完成，尚未生成路线。你可以继续修改，或浏览下方独立的固定演示路线。
          </p>
          <Link className="text-link" to="/discover">
            先去浏览演示店铺 <ArrowRight size={16} />
          </Link>
        </section>
      )}
      <section className="route-section" aria-labelledby="plan-demo-title">
        <h2 id="plan-demo-title">也可以，先看看漫游示例</h2>
        <p className="section-description">
          这条固定路线不会根据上方偏好变化。
        </p>
        <RouteTeaser />
      </section>
    </div>
  );
}
