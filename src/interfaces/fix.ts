import { Foldable } from 'fp-ts/lib/Foldable'
import { Functor, Functor1 } from 'fp-ts/lib/Functor'
import { HKT, Kind, URIS } from 'fp-ts/lib/HKT'

export interface Fix<F extends URIS> {
    unfix: Kind<F, Fix<F>>
}

export const fix = <F extends URIS>(unfix: Kind<F, Fix<F>>): Fix<F> => ({
    unfix
})

export const fromRecursive = <F extends URIS>(F: Functor1<F>) => 
    <A>(project: (a: A) => Kind<F, A>) => {
        const worker = (a: A): Fix<F> => {
            return fix(F.map(project(a), worker));
        };
        return worker;
    };

export const unwind = <F extends URIS>(F: Functor1<F>) =>
    <A>(embed: (fa: Kind<F, A>) => A) => {
        const worker = (term: Fix<F>): A => {
            return embed(F.map(term.unfix, worker));
        };
        return worker;
    };