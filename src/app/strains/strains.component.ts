import { Component } from '@angular/core';

@Component({
  selector: 'app-strains',
  standalone: false,
  templateUrl: './strains.component.html',
  styleUrl: './strains.component.scss'
})
export class StrainsComponent {
  products = [
    { name: 'Продукт 1', price: 100 },
    { name: 'Продукт 2', price: 200 },
    { name: 'Продукт 3', price: 300 },
    { name: 'Продукт 1', price: 100 },
    { name: 'Продукт 2', price: 200 },
    { name: 'Продукт 3', price: 300 },
  ];

  showMenu = false;

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }
}
