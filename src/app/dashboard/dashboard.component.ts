import {Component, OnInit} from '@angular/core';
import 'swiper/swiper-bundle.css';
import Swiper from 'swiper';
import {Navigation, Pagination} from 'swiper/modules';
import {ReactiveFormsModule} from '@angular/forms';
import { trigger, state, style, transition, animate } from '@angular/animations';
@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({
        height: '0',
        opacity: '0',
        overflow: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        opacity: '1'
      })),
      transition('collapsed <=> expanded', [
        animate('300ms ease-out')
      ])
    ]),
    trigger('blink', [
      state('hovered', style({
        backgroundColor: 'rgba(0, 39, 255, 0.1)'
      })),
      transition('* => hovered', [
        animate('500ms ease-in-out')
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit {
  backgroundImage = 'assets/images/back2.png';


  faqItems = [
    {
      question: 'Wie wählt man den passenden Strain aus?',
      answer: 'Achten Sie auf das THC/CBD-Verhältnis und das Terpenprofil.',
      isOpen: false
    },
    {
      question: 'Muss man für die Nutzung des Chats bezahlen?',
      answer: 'Nein, der Chat ist derzeit völlig kostenlos!',
      isOpen: false
    },
    {
      question: 'Was sind Strains-Punkte?',
      answer: 'Für jede authentische Bewertung erhalten Sie einen Punkt, den Sie bei unseren Partnern gegen Rabatte eintauschen können',
      isOpen: false
    },
    {
      question: 'Gibt es Nebenwirkungen?',
      answer: 'In seltenen Fällen können Mundtrockenheit oder leichter Schwindel auftreten.',
      isOpen: false
    },
    {
      question: 'Kann man es mit anderen Medikamenten kombinieren?',
      answer: 'Konsultieren Sie einen Arzt, bevor Sie es mit anderen Präparaten kombinieren.',
      isOpen: false
    }
  ];
  currentHoverIndex: number | null = null;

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




  toggleItem(index: number): void {
    this.faqItems[index].isOpen = !this.faqItems[index].isOpen;
  }

  hoverItem(index: number): void {
    this.currentHoverIndex = index;
  }

  unhoverItem(index: number): void {
    this.currentHoverIndex = null;
  }
}
