import { URIS } from 'fp-ts/lib/HKT';
import { Functor1 } from 'fp-ts/lib/Functor';

import { Algebra } from '../types/algebras';
import { Fix } from '../interfaces/fix';

export const naive_cata1 = <F extends URIS>(F: Functor1<F>) =>
    <A>(alg: Algebra<F, A>) => {
        const go = (term: Fix<F>): A => {
            // This is a fold.
            // We start with a recursive structure, and repeatedly apply the algebra to it,
            // collapsing the structure down to a single value.
            return alg(F.map(term.unfix, go));
        };
        return go;
    }
