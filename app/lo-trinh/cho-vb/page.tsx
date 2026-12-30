import type { Metadata } from "next";
import { StageView } from "../stage-view";
import { stageMetadata } from "../stage-metadata";

export const metadata: Metadata = stageMetadata("cho-vb");

export default function Page() {
  return <StageView slug="cho-vb" />;
}
