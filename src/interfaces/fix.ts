import { Functor } from 'fp-ts/lib/Functor'
import { HKT, URIS } from 'fp-ts/lib/HKT'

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