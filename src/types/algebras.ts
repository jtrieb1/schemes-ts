import { URIS, HKT, Kind } from 'fp-ts/lib/HKT'

export type Algebra<F extends URIS, A> = (fa: Kind<F, A>) => A;
export type Coalgebra<F extends URIS, A> = (a: A) => Kind<F, A>;