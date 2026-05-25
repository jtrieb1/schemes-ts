import * as RA from "fp-ts/ReadonlyArray"

import { fix, listFunctor, ListF, naive_ana1, naive_cata1, unwind, naive_hylo1 } from "../index";

describe("fix", () => {
  it("should create a fixed point of a functor", () => {
    const structure = fix([fix([fix([])])]);
    expect(structure).toEqual({
      unfix: [
        {
          unfix: [
            {
              unfix: []
            }
          ]
        }
      ]
    });
  });
});

describe("ana", () => {
  it("should generate a recursive structure of a given depth", () => {
    const coalg = (n: number) => n-1 > 0 ? [n - 1] : [];
    // This will generate a structure like { unfix: [{ unfix: [{ unfix: ... }] }] }, with the depth of the structure determined by the initial seed value.

    const result = naive_ana1(RA.Functor)(coalg)(5);

    // Fold back to a depth count: each unary layer adds 1.
    const embed = (fa: ReadonlyArray<number>) => fa.length ? fa[0] + 1 : 0;
    const unwound = unwind(RA.Functor)(embed)(result);

    expect(unwound).toEqual(4);
  });

  it("should generate a list with entries", () => {
    const coalg = (n: number): ListF<number> =>
      n > 0
        ? { _tag: "Cons", entry: `item-${n}`, next: n - 1 }
        : { _tag: "Nil" };

    const result = naive_ana1(listFunctor)(coalg)(3);

    const collect = (fa: ListF<ReadonlyArray<string>>) =>
      fa._tag === "Nil" ? [] : [fa.entry, ...fa.next];

    const entries = unwind(listFunctor)(collect)(result);

    expect(entries).toEqual(["item-3", "item-2", "item-1"]);
  });
});

describe("cata", () => {
  it("should collapse a recursive structure to a single value", () => {
    const alg = (fa: ReadonlyArray<number>) => fa.length ? fa[0] + 1 : 1;
    // This will take a structure like { unfix: [{ unfix: [{ unfix: ... }] }] } and collapse it down to a single number, where each unary layer adds 1.

    const result = naive_cata1(RA.Functor)(alg)({ unfix: [{ unfix: [{ unfix: [] }] }] });

    expect(result).toEqual(3);
  });

  it("should sum the entries of a list", () => {
    const alg = (fa: ListF<number>) =>
      fa._tag === "Nil" ? 0 : parseInt(fa.entry.split("-")[1]) + fa.next;

    const result = naive_cata1(listFunctor)(alg)({
      unfix: {
        _tag: "Cons",
        entry: "item-3",
        next: {
          unfix: {
            _tag: "Cons",
            entry: "item-2",
            next: {
              unfix: {
                _tag: "Cons",
                entry: "item-1",
                next: { unfix: { _tag: "Nil" } }
              }
            }
          }
        }
      }
    });

    expect(result).toEqual(6);
  });
});

describe("hylo", () => {
  it("should generate a structure and then collapse it back down to a single value", () => {
    // Our coalgebra generates a list of numbers counting down to zero from the seed number
    const coalg = (n: number) => n == 0 ? { _tag: "Nil" as const } : { _tag: "Cons" as const, entry: `${n}`, next: n - 1 };
    // Our algebra takes a list of numbers and sums them up
    const alg = (fa: ListF<number>) => fa._tag === "Nil" ? 0 : parseInt(fa.entry) + fa.next;

    const result = naive_hylo1(listFunctor)(alg, coalg)(5);

    expect(result).toEqual(15);
  });
});