import { URIS } from 'fp-ts/lib/HKT'
import { Functor1 } from 'fp-ts/lib/Functor'

import { Coalgebra } from '../types/algebras'
import { fix, Fix } from '../interfaces/fix'

export const naive_ana1 = <F extends URIS>(F: Functor1<F>) =>
    <A>(coalg: Coalgebra<F, A>) => {
        const go = (seed: A): Fix<F> => {
            // This is an unfold.
            // We start with a seed value, and repeatedly apply the coalgebra to it,
            // building up the fixpoint structure as we go.
            return fix(F.map(coalg(seed), go));
        };

        return go;
    };
