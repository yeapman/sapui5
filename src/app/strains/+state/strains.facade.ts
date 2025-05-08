import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { Observable } from 'rxjs';

import {selectStrains} from './strains.selectors';
import {Product} from '../models/strains.model';


@Injectable({ providedIn: 'root' })
export class ArticlesFacade {
  private readonly store = inject(Store);
  public readonly strains$: Observable<Product[]> = this.store.select(selectStrains);
  // public readonly articlesEntities$ = this.store.select(selectArticlesEntities);


  // editArticle(articleData:CreateArticle, id:number){
  //   this.store.dispatch(ArticlesActions.editArticle({articleData, id}));
  // }
  //
  // publishArticle(article: CreateArticle) {
  //   this.store.dispatch(ArticlesActions.publishArticle({ article }));
  // }
}
