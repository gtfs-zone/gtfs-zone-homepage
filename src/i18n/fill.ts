// Apart from catalogs.ts, so the browser can use it without the catalogs.

/** Replace `{name}` placeholders. */
export function fill(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  );
}
