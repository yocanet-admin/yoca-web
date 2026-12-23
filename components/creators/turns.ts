/**
 * One film at a time, on the whole page. Players that want to run stand in a
 * line; the first one plays, the others wait with their picture still. So two
 * cards never move together and two films can never be heard together.
 */
export type Turn = (mine: boolean) => void;
export function createTurns() {
  const line: Array<{ id: symbol; tell: Turn }> = [];
  const lead = (next: () => void) => {
    const before = line[0];
    next();
    if (line[0] === before) return;
    before?.tell(false);
    line[0]?.tell(true);
  };
  return {
    /** Wait for a turn; plays at once when nobody else does. */
    join(id: symbol, tell: Turn) {
      if (line.some((one) => one.id === id)) return;
      lead(() => line.push({ id, tell }));
    },
    leave(id: symbol) {
      const at = line.findIndex((one) => one.id === id);
      if (at < 0) return;
      const mine = at === 0;
      const [gone] = line.splice(at, 1);
      if (mine) {
        gone.tell(false);
        line[0]?.tell(true);
      }
    },
    /** The visitor pressed play here. */
    take(id: symbol, tell: Turn) {
      lead(() => {
        const at = line.findIndex((one) => one.id === id);
        const one = at < 0 ? { id, tell } : line.splice(at, 1)[0];
        line.unshift(one);
      });
    },
    /** A film came to its end: the next one, if somebody waits. */
    pass(id: symbol) {
      if (line[0]?.id !== id || line.length < 2) return false;
      lead(() => line.push(line.shift()!));
      return true;
    },
  };
}
export const turns = createTurns();
