/** Finds an entry by slug along with the entries either side of it, wrapping at the ends. */
export function findWithNeighbours<T extends { slug: string }>(entries: T[], slug: string | undefined) {
  const index = entries.findIndex((entry) => entry.slug === slug);
  if (index === -1) return undefined;
  return {
    entry: entries[index],
    previous: entries.at(index - 1)!,
    next: entries[(index + 1) % entries.length],
  };
}
