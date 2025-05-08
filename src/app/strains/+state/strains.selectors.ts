import { createFeatureSelector, createSelector } from '@ngrx/store';
import {strainsAdapter, strainsFeature, StrainsState} from './strains.reducer';


export const { selectStrainsState, selectIds, selectStatus } = strainsFeature;

const { selectAll, selectEntities } = strainsAdapter.getSelectors();

export const selectStrains = createSelector(selectStrainsState, (state: StrainsState) => selectAll(state));

// export const selectArticlesEntities = createSelector(selectArticlesState, (state: ArticlesState) =>
//   selectEntities(state)
// );

// export const selectArticleForEdit = createSelector(
//   selectQueryParams,
//   selectArticlesEntities,
//   ({ id }, entities) => entities[id] || null
// );
//
// export const selectOpenedArticle = createSelector(
//   selectRouteParams,
//   selectArticlesEntities,
//   ({ id }, entities) => entities[id] || null
// );
