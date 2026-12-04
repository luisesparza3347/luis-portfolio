import { KINDS } from '../content.config';

type Sortable = { data: { kind: (typeof KINDS)[number]; order: number } };

/**
 * The one ordering for every list of work (Work index, Home rows, the case
 * "Next:" chain): professional work, then projects, then competitions, and by
 * `order` within each kind. `rank` swaps in another within-kind number, such
 * as Home's own home.order.
 */
export function sortWork<T extends Sortable>(items: T[], rank: (item: T) => number = (i) => i.data.order): T[] {
  return [...items].sort((a, b) => KINDS.indexOf(a.data.kind) - KINDS.indexOf(b.data.kind) || rank(a) - rank(b));
}
