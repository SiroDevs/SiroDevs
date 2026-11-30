// Replaces named placeholders in localized copy.
export function formatMessage(
  copy: string,
  values: Record<string, string>,
): string {
  return copy.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    return values[key] ?? placeholder;
  });
}
