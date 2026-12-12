import paths from "@/data/buyer-paths.json";

type Destination = { label: string; url: string };
type Path = {
  question: string;
  detail: string;
  action: string;
  url: string;
  offer?: Destination;
};

export function BuyerPath({ slug }: { slug: string }) {
  const entry = (paths as Record<string, Path>)[slug];
  if (!entry) return null;
  const links = [{ label: entry.action, url: entry.url }];
  if (entry.offer) links.push(entry.offer);

  return (
    <section aria-labelledby="buyer-question" className="panel grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-center md:p-7">
      <div className="space-y-2">
        <h2 id="buyer-question" className="text-xl font-semibold text-white">{entry.question}</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{entry.detail}</p>
      </div>
      <div className="flex flex-col gap-3">
        {links.map(({label, url}, i) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-terminal/60 px-4 py-2 text-center font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terminal ${i ? "bg-terminal text-black" : "text-terminal hover:bg-terminal/10"}`}>
            {label}<span aria-hidden="true" className="ml-2">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
