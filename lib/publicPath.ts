export function publicPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return `${process.env.PAGES_BASE_PATH || ""}${path}`;
}
