/** 沿用团队提供的原始小程序图标，不重新绘制品牌形象。 */
export default function BrandMark() {
  return (
    <img
      className="brand-mark"
      src={`${import.meta.env.BASE_URL}brand/malljoy-app-icon.png`}
      width="52"
      height="52"
      alt=""
    />
  );
}
