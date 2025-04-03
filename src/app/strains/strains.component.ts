import {Component, Input, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {ProductService} from '../services/products.service';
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

  constructor(private router: Router, public auth: AuthService, public productService: ProductService ) {}


  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
    })
  }

  navigateToDetail(id: string) {
    this.router.navigate(['strains', id]);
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
