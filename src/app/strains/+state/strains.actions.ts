import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {Product} from '../models/strains.model';
// import { CreateArticle } from '../models/create-article.model';
// import { Article } from '../models/article.model';

export const StrainsActions = createActionGroup({
  source: 'Strains',
  events: {
    // publishArticle: props<{ article: CreateArticle }>(),
    // publishArticleSuccess: emptyProps(),
    // publishArticleFailed: props<{ error: Error }>(),
    //
    // editArticle: props<{ articleData: CreateArticle; id: number }>(),
    // editArticleSuccess: props<{ articles: Article }>(),
    // editArticleFailed: props<{ error: Error }>(),

    loadStrains: emptyProps(),
    loadStrainsSuccess: props<{ strains: Product[] }>(),
    loadStrainsFailed: props<{ error: Error }>(),
    //
    // getArticleForEdit: props<{ id: string }>(),
    // getArticleForEditSuccess: props<{ article: Article }>(),
    // getArticleForEditFailed: props<{ error: Error }>(),
    //
    // getArticleForRead: emptyProps(),
    // getArticleForReadSuccess: props<{ article: Article }>(),
    // getArticleForReadFailed: props<{ error: Error }>(),

    deleteColumn: props<{ columnIndex: number }>(),
  },
});
