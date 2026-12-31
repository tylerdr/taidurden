import paths from "@/data/buyer-paths.json";
import { productQuestion } from "@/lib/product-question";

type Destination = { label: string; url: string };
type Task = {
  question: string;
  detail: string;
  action: string;
  url: string;
  offer?: Destination;
};
type Path = Task & { alternative?: Task; service?: Destination & { detail: string } };

function BuyerTask({ task, service, titleId }: { task: Task; service?: Path["service"]; titleId: string }) {
  const links = [
    { label: task.action, url: task.url, method: "example" },
    ...(task.offer ? [{ ...task.offer, method: "purchase_information" }] : []),
    ...(service ? [{ ...service, method: "review_scope" }] : []),
  ];
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
      <div className="space-y-2">
        <h2 id={titleId} className="text-xl font-semibold text-white">{task.question}</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{task.detail}</p>
        {service && <p className="max-w-2xl leading-relaxed text-white/90">{service.detail}</p>}
      </div>
      <div className="flex flex-col gap-3">
        {links.map(({label, url, method}, i) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer"
            data-ga-event="product_path_open" data-ga-method={method} data-ga-placement={titleId}
            className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-terminal/60 px-4 py-2 text-center font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terminal ${i ? "bg-terminal text-black" : "text-terminal hover:bg-terminal/10"}`}>
            {label}<span aria-hidden="true" className="ml-2">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function BuyerPath({ slug, name }: { slug: string; name: string }) {
  const entry = (paths as Record<string, Path>)[slug];
  if (!entry) return null;
  return (
    <section aria-labelledby="buyer-question" className="panel space-y-6 p-5 md:p-7">
      <BuyerTask task={entry} service={entry.service} titleId="buyer-question" />
      {entry.alternative && (
        <div className="border-t border-white/10 pt-6">
          <BuyerTask task={entry.alternative} titleId="other-question" />
        </div>
      )}
      <div className="border-t border-white/10 pt-3">
        <a href={productQuestion(name)} data-ga-event="product_draft_open" data-ga-method="email"
          data-ga-placement="buyer_question"
          className="inline-flex min-h-11 items-center font-semibold text-terminal underline underline-offset-4">
          Ask about {name}
        </a>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Opens an email draft. Leave out personal records, private files, payment details and access codes.
        </p>
      </div>
    </section>
  );
}
