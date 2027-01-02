// The public site's path is authoritative, including / for a custom domain.
export function pagesBasePath(basePath: string | undefined, siteUrl: string | undefined): string {
  const path = siteUrl ? new URL(siteUrl).pathname : basePath || '/';
  const segments = path.split('/').filter(Boolean);
  return segments.length ? `/${segments.join('/')}/` : '/';
}