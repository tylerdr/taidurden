export function productQuestion(name: string) {
  const subject = encodeURIComponent(name + " product question");
  const body = encodeURIComponent([
    "I’m interested in " + name + ".",
    "The task I want to finish is ",
    "Before I decide, I’d like to know ",
  ].join("\r\n\r\n"));
  return "mailto:tai@sprinterconsulting.com?subject=" + subject + "&body=" + body;
}
