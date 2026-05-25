import { Functor } from 'fp-ts/lib/Functor'
import { HKT, URIS } from 'fp-ts/lib/HKT'
import { Monad } from 'fp-ts/lib/Monad'
import { Applicative } from 'fp-ts/lib/Applicative'
import { Foldable } from 'fp-ts/lib/Foldable'
import { Traversable } from 'fp-ts/lib/Traversable'
import { Option } from 'fp-ts/lib/Option'
import { Either } from 'fp-ts/lib/Either'

export interface Fix<F extends URIS> {
    unfix: HKT<F, Fix<F>>
}

export const fix = <F extends URIS>(unfix: HKT<F, Fix<F>>): Fix<F> => ({
    unfix
})

export const fromRecursive = <F extends URIS>(F: Functor<F>) => 
    <A>(project: (a: A) => HKT<F, A>) => {
        const worker = (a: A): Fix<F> => {
            return fix(F.map(project(a), worker));
        };
        return worker;
    };