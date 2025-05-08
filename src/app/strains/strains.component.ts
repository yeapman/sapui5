import {Component, inject, Input, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {ProductService} from '../services/products.service';
import {Store} from '@ngrx/store';
import {StrainsActions, StrainsSelectors} from '.';
import {selectStrains} from './+state/strains.selectors';
interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}
@Component({
  selector: 'app-strains',
  standalone: false,
  templateUrl: './strains.component.html',
  styleUrl: './strains.component.scss'
})
export class StrainsComponent implements OnInit {
  private readonly store = inject(Store);

  public readonly articles$ = this.store.select(StrainsSelectors.selectStrains) ;

  // products = [
  //   { name: 'Продукт 1', price: 100 },
  //   { name: 'Продукт 2', price: 200 },
  //   { name: 'Продукт 3', price: 300 },
  //   { name: 'Продукт 1', price: 100 },
  //   { name: 'Продукт 2', price: 200 },
  //   { name: 'Продукт 3', price: 300 },
  // ];
  selectedRating = 'any';
  products: any;

  @Input() rating: number = 5

  constructor(private router: Router, public auth: AuthService, public productService: ProductService ) {
    this.store.dispatch(StrainsActions.loadStrains());

    console.log('NICE', this.articles$)
  }


  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      console.log(products);
      this.products = products;
    })
  }

  navigateToDetail(product: any) {
    this.router.navigate(['strains', product.id], {
      state: {
        userData: product
      }
    });
    // Или относительно текущего маршрута:
    // this.router.navigate([id], { relativeTo: this.route });
  }

  showMenu = false;

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }


  getStrains() {
  }


  filterProducts(rating: string) {
    this.selectedRating = rating;
  }

}
