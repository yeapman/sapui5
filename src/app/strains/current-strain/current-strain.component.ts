// current-strain.component.ts
import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {ReviewModalComponent} from '../../../shared/review-modal/review-modal.component';
import {ActivatedRoute, Router} from '@angular/router';
import {ReviewService} from '../../services/review.service';
import {ThisReceiver} from '@angular/compiler';
import {Product} from '../models/strains.model';


// interface Review {
//   id: number;
//   author: string;
//   text: string;
//   rating: number;
//   date: Date;
// }
interface Review {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  ratingQuantity: number;
  strain: string;
  CBH: string;
  THC: string;
  country: string;
  feedback: number;
  genetics: string;
  createdAt: string;
  rating: string;
  allFeedback: string;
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
  allReviews: Review[] = [];
  product!: Product;
  ngOnInit() {
    this.loadReviews();
    if (!this.product) {
      const storedProduct = sessionStorage.getItem('currentProduct');
      this.product = storedProduct ? JSON.parse(storedProduct) : null;
    }

    if (!this.product) {
      // Редирект или обработка отсутствия данных
      this.router.navigate(['/error'], {
        state: { error: 'Product data not available' }
      });
    }

    console.log(this.product, 'asdasdassad');

  }
  constructor(private dialog: MatDialog, private router: Router, private service: ReviewService) {
    const navigation = this.router.getCurrentNavigation();
    this.product = navigation?.extras.state?.['userData'];
    console.log(this.product);
    if (this.product) {
      sessionStorage.setItem('currentProduct', JSON.stringify(this.product));
    }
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
    // const mockReviews: Review[] = Array.from({length: 20}, (_, i) => ({
    //   id: i + 1,
    //   author: `User ${i + 1}`,
    //   text: `This is review text ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
    //   rating: Math.floor(Math.random() * 5) + 1,
    //   date: new Date(Date.now() - Math.random() * 1000000000)
    // }));

    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    // this.reviews = mockReviews.slice(startIndex, startIndex + this.itemsPerPage);

   this.service.getAllFeedbacks(this.product.id).subscribe(data => {
     console.log(data);
     this.allReviews = data;
     this.totalPages = Math.ceil(this.allReviews.length / this.itemsPerPage);
     this.updateVisibleReviews();
   })
  }


  updateVisibleReviews() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.reviews = this.allReviews.slice(startIndex, endIndex);
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updateVisibleReviews(); // Просто обновляем отображаемые отзывы
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updateVisibleReviews(); // Просто обновляем отображаемые отзывы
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
