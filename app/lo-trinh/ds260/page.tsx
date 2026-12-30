import type { Metadata } from "next";
import { StageView } from "../stage-view";
import { stageMetadata } from "../stage-metadata";

export const metadata: Metadata = stageMetadata("ds260");

export default function Page() {
  return <StageView slug="ds260" />;
}
