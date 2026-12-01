export const clinicQuoteJob = {
  anchor: "compare-clinic-quotes",
  title: "Compare TRT clinic quotes",
  productIds: ["ShotFreeTRT", "PeakedLabs"],
};

export const drawingRevisionJob = {
  anchor: "compare-drawing-revisions",
  title: "Compare equipment drawing revisions",
  productIds: ["SpecSprint"],
};

export function matchingDirectoryJobs(query: string) {
  const terms = query.toLowerCase().match(/[\p{L}\p{N}]+/gu);
  if (!terms) return [];

  return [clinicQuoteJob, drawingRevisionJob].filter(job => {
    const words = job.title.toLowerCase().split(" ");
    return terms.every(term => words.some(word => word.startsWith(term)));
  });
}
