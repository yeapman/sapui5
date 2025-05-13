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
  customAverageRating: number = 0;

  ngOnInit() {
    this.loadReviews();
    this.averageRating();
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

  }
  constructor(private dialog: MatDialog, private router: Router, private service: ReviewService) {
    const navigation = this.router.getCurrentNavigation();
    this.product = navigation?.extras.state?.['userData'];
    console.log(this.product);
    if (this.product) {
      sessionStorage.setItem('currentProduct', JSON.stringify(this.product));
    }
  }



  openReviewModal(product: any): void {
    const dialogRef = this.dialog.open(ReviewModalComponent, {
      width: '500px',
      data: { product }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
       this.loadReviews()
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
     this.allReviews = data;
     this.totalPages = Math.ceil(this.allReviews.length / this.itemsPerPage);
     this.updateVisibleReviews();
   })
  }

  averageRating() {
    const total = this.allReviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
    return this.allReviews.length ? Math.round((total / this.allReviews.length) * 10) / 10 : 0;
  }

  getStarType(index: number): 'full' | 'half' | 'empty' {
    const rating = this.averageRating(); // например, 4.2
    if (index <= Math.floor(rating)) return 'full';
    if (index - rating < 1) return 'half';
    return 'empty';
  }


  updateVisibleReviews() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.reviews = this.allReviews.slice(startIndex, endIndex);
    this.averageRating()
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
