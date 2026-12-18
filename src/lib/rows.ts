import type { AssessmentRow } from "@/db/schema";
import type { GameResult, Observation } from "./types";
import { aggregate } from "./signals";
import type { ReportInput } from "./profile";

export function rowToInput(row: AssessmentRow): ReportInput {
  const results = row.results as GameResult[];
  const agg = aggregate(results);
  return {
    id: row.id,
    name: row.name,
    birthDate: row.birthDate,
    ageGroup: row.ageGroup,
    mode: row.mode,
    nonVerbal: row.nonVerbal,
    clientCode: row.clientCode,
    signals: agg.values,
    counts: agg.counts,
    results,
    observations: row.observations as Observation[],
    sessionNote: row.sessionNote,
    aiText: row.aiText,
    aiSource: row.aiSource,
    createdAt: row.createdAt.toISOString(),
  };
}
