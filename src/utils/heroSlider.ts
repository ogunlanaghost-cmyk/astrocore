export function normalizeSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(current: number, total: number): number {
  return normalizeSlideIndex(current + 1, total);
}

export function getPrevSlideIndex(current: number, total: number): number {
  return normalizeSlideIndex(current - 1, total);
}

export function formatSlideNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function calculateAverageRating(
  reviews: ReadonlyArray<{ rating: number }>
): string {
  if (reviews.length === 0) return '0.0';
  const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
  return (sum / reviews.length).toFixed(1);
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
