import { URIS } from 'fp-ts/lib/HKT';
import { Functor } from 'fp-ts/lib/Functor';

import { Algebra } from '../types/algebras';
import { Fix } from '../interfaces/fix';

export const naive_cata = <F extends URIS>(F: Functor<F>) =>
    <A>(alg: Algebra<F, A>) => 
        (term: Fix<F>): A => {
            // The following essentially maps the algebra over the
            // structure, using one stack frame per level,
            // applying the algebra at each level as it goes back up the structure.
            return alg(F.map(term.unfix, naive_cata(F)(alg)));
        }
