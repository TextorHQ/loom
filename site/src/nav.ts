// The order of the docs in the sidebar. Every file in docs/ must appear here; the build fails if one is missing.
export const docGroups: { name: string; ids: string[] }[] = [
  { name: "Start", ids: ["principles", "rules", "agents", "products", "migration"] },
  { name: "Foundations", ids: ["color", "type", "space", "motion", "words", "accessibility", "platforms"] },
];
