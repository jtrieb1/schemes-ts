import { URIS } from 'fp-ts/lib/HKT'
import { Functor } from 'fp-ts/lib/Functor'

import { Coalgebra } from '../types/algebras'
import { fix, Fix } from '../interfaces/fix'

export const naive_ana = <F extends URIS>(F: Functor<F>) =>
    <A>(coalg: Coalgebra<F, A>) => (seed: A): Fix<F> => {
        // This is an unfold.
        // We start with a seed value, and repeatedly apply the coalgebra to it,
        // building up the fixpoint structure as we go.
        // Requires one stack frame per level of the structure.
        return fix(F.map(coalg(seed), naive_ana(F)(coalg)));
    };