export type ProjectFeatureIcon =
  | "bookmark"
  | "box"
  | "download"
  | "footprints"
  | "gamepad"
  | "history"
  | "layers"
  | "list"
  | "music"
  | "palette"
  | "pen"
  | "route"
  | "trophy"
  | "users";

export interface ProjectFeature {
  icon: ProjectFeatureIcon;
  title: string;
  description: string;
}
