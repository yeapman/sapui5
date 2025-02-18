import {Component, OnInit} from '@angular/core';
import 'swiper/swiper-bundle.css';
import Swiper from 'swiper';
import {Navigation, Pagination} from 'swiper/modules';
import {ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  ngOnInit() {
    const swiper = new Swiper('.swiper-container', {
      modules: [Navigation, Pagination],
      spaceBetween: 10,
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
    });
  }
}
