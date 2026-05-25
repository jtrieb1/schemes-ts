import { Functor1 } from 'fp-ts/lib/Functor'

export const ListURI = 'List'
export type ListURI = typeof ListURI

export type ListF<A> =
    | { readonly _tag: 'Nil' }
    | { readonly _tag: 'Cons'; readonly entry: string; readonly next: A }

declare module 'fp-ts/lib/HKT' {
    interface URItoKind<A> {
        readonly List: ListF<A>
    }
}

export const listFunctor: Functor1<ListURI> = {
    URI: ListURI,
    map: <A, B>(fa: ListF<A>, f: (a: A) => B): ListF<B> =>
        fa._tag === 'Nil'
            ? fa
            : {
                  _tag: 'Cons',
                  entry: fa.entry,
                  next: f(fa.next),
              },
}