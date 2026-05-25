import { URIS } from 'fp-ts/lib/HKT'
import { Functor1 } from 'fp-ts/lib/Functor'

import { Algebra, Coalgebra } from '../types/algebras'
import { Fix } from '../interfaces/fix'

export const naive_hylo1 = <F extends URIS>(F: Functor1<F>) =>
    <A>(alg: Algebra<F, A>, coalg: Coalgebra<F, A>) => {
        const go = (seed: A): A => {
            // This is a hylomorphism.
            // We start with a seed value, and repeatedly apply the coalgebra to it,
            // building up the fixpoint structure as we go, and then applying the algebra
            // to collapse it back down to a single value.
            return alg(F.map(coalg(seed), go));
        };

        return go;
    };