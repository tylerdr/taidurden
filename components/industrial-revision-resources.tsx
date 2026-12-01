import { drawingRevisionJob } from "@/lib/directory-jobs";
import { DirectoryResourceLink } from "@/components/directory-resource-link";

const campaign = "utm_source=taidurden&utm_medium=referral&utm_campaign=industrial_workflow&referrer_property=taidurden";

export function IndustrialRevisionResources() {
  return (
    <section id={drawingRevisionJob.anchor} tabIndex={-1} aria-labelledby="drawing-revision-heading" className="panel space-y-5 p-5 sm:p-7">
      <h2 id="drawing-revision-heading" className="text-2xl font-semibold text-white">{drawingRevisionJob.title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold text-white">Trace a changed specification</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Open SpecSprint’s fictional pump catalog and choose “Compare selected record.” Check Revision B’s conflicting 80 and 100 L/min values against Revision C’s correction to 100 L/min on page 2. Download the comparison JSON to keep the source excerpts.
          </p>
          <DirectoryResourceLink kind="revision_comparison" href={`https://specsprint.ai/catalog/?exercise=pump-revision&${campaign}&utm_content=revision_comparison`}>
            Compare the pump revisions
          </DirectoryResourceLink>
        </div>
        <div>
          <h3 className="font-semibold text-white">Scope a pilot for your drawing library</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick one lookup your team repeats. Bring the equipment family, who reviews the answer, how many revisions arrive each month and how long a lookup takes. Scoping starts with metadata only. Agree on file limits, acceptance criteria, price and delivery before work begins.
          </p>
          <DirectoryResourceLink kind="pilot_scope" href={`https://specsprint.ai/start/?${campaign}&utm_content=pilot_scope`}>
            Review the pilot scope
          </DirectoryResourceLink>
        </div>
      </div>
    </section>
  );
}
