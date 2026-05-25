import { URIS, HKT } from 'fp-ts/lib/HKT'

export type Algebra<F extends URIS, A> = (fa: HKT<F, A>) => A;
export type Coalgebra<F extends URIS, A> = (a: A) => HKT<F, A>;