export function parsePage(value: string | null): number | null {
  return value !== null && /^[1-9]\d*$/u.test(value) ? Number(value) : null;
}

export function buildListSearch(page: number, search: string): string {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('search', search);
  }
  return `?${params.toString()}`;
}
