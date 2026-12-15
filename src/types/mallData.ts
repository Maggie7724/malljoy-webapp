/** 新增领域模型，独立于原有 UI 的 Place / Facility，不改变旧接口。 */
export type VerificationStatus = "verified" | "pending" | "mock" | "historical";
export type SourceType =
  "mall_official" | "brand_official" | "user_provided" | "mock";
export interface Coordinates {
  x: number;
  y: number;
  system: string;
}
export interface DataProvenance {
  id: string;
  name: string;
  category: string;
  floor: string | null;
  sourceId: string | null;
  sourceUrl: string | null;
  sourceType: SourceType;
  collectedAt: string;
  verifiedAt: string | null;
  verificationStatus: VerificationStatus;
  isMock: boolean;
  reviewedBy: string | null;
  claims: { field: string; value: string }[];
  notes: string;
}
export interface Store extends DataProvenance {
  kind: "Store";
  unit: string | null;
  openingHours: string | null;
  coordinates: Coordinates | null;
}
export interface Floor extends DataProvenance {
  kind: "Floor";
  level: number | null;
  mapAssetUrl: string | null;
}
export interface Facility extends DataProvenance {
  kind: "Facility";
  description: string | null;
  coordinates: Coordinates | null;
}
export interface Event extends DataProvenance {
  kind: "Event";
  description: string | null;
  startsAt: string | null;
  endsAt: string | null;
  coordinates: Coordinates | null;
}
export interface MallInformation extends DataProvenance {
  kind: "MallInformation";
  address: string | null;
  openingHours: string | null;
  coordinates: Coordinates | null;
}
export interface TransportInformation extends DataProvenance {
  kind: "TransportInformation";
  station: string | null;
  line: string | null;
  exit: string | null;
  coordinates: Coordinates | null;
}
export interface RouteNode extends DataProvenance {
  kind: "RouteNode";
  coordinates: Coordinates | null;
}
export interface RouteEdge extends DataProvenance {
  kind: "RouteEdge";
  fromNodeId: string;
  toNodeId: string;
  distanceMeters: number | null;
  accessible: boolean | null;
}
export type MallRecord =
  | Store
  | Floor
  | Facility
  | Event
  | MallInformation
  | TransportInformation
  | RouteNode
  | RouteEdge;
export interface Catalog {
  schemaVersion: 1;
  records: MallRecord[];
}
export interface SourcePolicy {
  id: string;
  source_url: string;
  robots_status: string;
  terms_status: string;
  reuse_permission_status: string;
  automationAllowed: boolean;
  publicationAllowed: boolean;
  authorizationEvidence: string | null;
}
