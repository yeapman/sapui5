// review-page.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-review-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rating-stars.component.html',
  styleUrls: ['./rating-stars.component.scss']
})
export class ReviewPageComponent {
  @Input() strainId!: string;

  reviews = [
    {
      author: 'User1',
      rating: 5,
      date: '2024-03-01',
      text: 'Excellent quality!'
    },
    {
      author: 'User2',
      rating: 4,
      date: '2024-03-02',
      text: 'Good experience'
    }
  ];

  sortOptions = ['Newest', 'Highest Rated', 'Lowest Rated'];
  selectedSort = 'Newest';
}
