import { clinicQuoteJob } from "@/lib/directory-jobs";
import { DirectoryResourceLink } from "@/components/directory-resource-link";

export function ClinicQuoteResources() {
  return (
    <section id={clinicQuoteJob.anchor} tabIndex={-1} aria-labelledby="clinic-quote-heading" className="panel space-y-5 p-5 sm:p-7">
      <div>
        <h2 id="clinic-quote-heading" className="text-2xl font-semibold text-white">{clinicQuoteJob.title}</h2>
        <p className="mt-2 text-muted-foreground">Check what a testosterone replacement therapy clinic includes and what you would pay over the same period.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold text-white">Still waiting on a complete quote?</h3>
          <p className="mt-1 text-sm text-muted-foreground">Use ShotFreeTRT’s free checklist to ask about signup fees, recurring charges and what the clinic bills separately.</p>
          <DirectoryResourceLink kind="checklist" href="https://shotfreetrt.com/decision-guide">Open the quote checklist</DirectoryResourceLink>
        </div>
        <div>
          <h3 className="font-semibold text-white">Have two written quotes?</h3>
          <p className="mt-1 text-sm text-muted-foreground">Use the free PeakedLabs calculator to compare setup costs, membership, lab fees and shipping side by side.</p>
          <DirectoryResourceLink kind="calculator" href="https://peakedlabs.com/tools/trt-cost-calculator">Compare the costs</DirectoryResourceLink>
        </div>
      </div>
      <div className="border-t border-white/10 pt-4">
        <h3 className="font-semibold text-white">Want a workbook for your appointment?</h3>
        <p className="mt-1 text-sm text-muted-foreground">The PeakedLabs Clinic Decision Kit includes nine printable worksheets. The four-page sample is free. The full kit is $29 once.</p>
        <div className="flex flex-wrap gap-x-6">
          <DirectoryResourceLink kind="sample" href="https://peakedlabs.com/guides/trt-clinic-decision-kit-sample.pdf">Read the free PDF sample</DirectoryResourceLink>
          <DirectoryResourceLink kind="workbook" href="https://peakedlabs.com/guides/trt-clinic-decision-kit">View the full workbook</DirectoryResourceLink>
        </div>
      </div>
    </section>
  );
}
