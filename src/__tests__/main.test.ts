import * as RA from "fp-ts/ReadonlyArray"

import { fix, naive_ana1, naive_cata1, unwind } from "../index";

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
});

describe("cata", () => {
  it("should collapse a recursive structure to a single value", () => {
    const alg = (fa: ReadonlyArray<number>) => fa.length ? fa[0] + 1 : 1;
    // This will take a structure like { unfix: [{ unfix: [{ unfix: ... }] }] } and collapse it down to a single number, where each unary layer adds 1.

    const result = naive_cata1(RA.Functor)(alg)({ unfix: [{ unfix: [{ unfix: [] }] }] });

    expect(result).toEqual(3);
  });
});