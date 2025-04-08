// current-strain.component.ts
import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {ReviewModalComponent} from '../../../shared/review-modal/review-modal.component';

interface Review {
  id: number;
  author: string;
  text: string;
  rating: number;
  date: Date;
}

@Component({
  selector: 'app-current-strain',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-strain.component.html',
  styleUrls: ['./current-strain.component.scss']
})
export class CurrentStrainComponent implements OnInit {
  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 4; // 20 reviews / 5 per page
  reviews: Review[] = [];

  ngOnInit() {
    this.loadReviews();
  }
  constructor(private dialog: MatDialog) {
  }

  openReviewModal(): void {
    const dialogRef = this.dialog.open(ReviewModalComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Отзыв отправлен:', result);
        // Отправка данных на сервер
      }
    });
  }


  loadReviews() {
    // Заглушка данных. В реальном приложении загружать с сервера
    const mockReviews: Review[] = Array.from({length: 20}, (_, i) => ({
      id: i + 1,
      author: `User ${i + 1}`,
      text: `This is review text ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
      rating: Math.floor(Math.random() * 5) + 1,
      date: new Date(Date.now() - Math.random() * 1000000000)
    }));

    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    this.reviews = mockReviews.slice(startIndex, startIndex + this.itemsPerPage);
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadReviews();
    }
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadReviews();
    }
  }


  strain = {
    id: '1',
    name: 'Example Strain',
    rating: 4.5,
    description: 'Premium quality cannabis strain',
    effects: ['Relaxing', 'Euphoric', 'Creative'],
    reviewCount: 42
  };
}
