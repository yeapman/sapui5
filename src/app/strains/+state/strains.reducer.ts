import { createFeature, createReducer, on } from '@ngrx/store';
// import { ArticlesActions } from './articles.actions';
// import { LoadingStatus } from '@users/core/data-access';

import { EntityAdapter, EntityState, createEntityAdapter } from '@ngrx/entity';
import {Product} from '../models/strains.model';
import {StrainsActions} from './strains.actions';

// export const articlesFeatureKey = 'articles';

export type LoadingStatus = 'init' | 'loading' | 'loaded' | 'error';

export interface StrainsState extends EntityState<Product> {
  status: LoadingStatus;
}

export const strainsAdapter: EntityAdapter<Product> = createEntityAdapter<Product>();

export const initialArticlesState: StrainsState = strainsAdapter.getInitialState({
  status: 'init',
});

export const strainsFeature = createFeature({
  name: 'strains',
  reducer: createReducer(
    initialArticlesState,

    on(StrainsActions.loadStrains, (state) => ({
      ...state,
      status: 'loading' as const,
    })),

    on(StrainsActions.loadStrainsSuccess, (state, { strains }) =>
      strainsAdapter.setAll(strains, { ...state, status: 'loaded' as const })
    ),
    // on(ArticlesActions.editArticleSuccess, (state, { articles }) =>
    //   articlesAdapter.updateOne(
    //     {
    //       id: articles.id,
    //       changes: articles,
    //     },
    //     state
    //   )
    // ),
    // on(ArticlesActions.loadArticlesFailed, (state) => ({
    //   ...state,
    //   status: 'error' as const,
    // })),

    // on(ArticlesActions.getArticleForEdit, (state) => ({
    //   ...state,
    //   status: 'loading' as const,
    // })),
    //
    // on(ArticlesActions.getArticleForEditSuccess, (state, { article }) =>
    //   articlesAdapter.addOne({ ...article }, { ...state, status: 'loaded' as const })
    // ),
    //
    // on(ArticlesActions.getArticleForRead, (state) => ({
    //   ...state,
    //   status: 'loading' as const,
    // })),
    //
    // on(ArticlesActions.getArticleForReadSuccess, (state, { article }) =>
    //   articlesAdapter.addOne({ ...article }, { ...state, status: 'loaded' as const })
    // )
  ),
});
