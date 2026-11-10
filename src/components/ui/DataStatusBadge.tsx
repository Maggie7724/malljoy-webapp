import { statusLabels } from "../../data/catalogValidation";
import type { VerificationStatus } from "../../types/mallData";

/** 四种状态统一措辞；未来真实卡片不得沿用“模拟”硬编码。 */
export default function DataStatusBadge({
  status,
  className = "pill",
}: {
  status: VerificationStatus;
  className?: string;
}) {
  return (
    <span className={className} data-verification-status={status}>
      {statusLabels[status]}
    </span>
  );
}
