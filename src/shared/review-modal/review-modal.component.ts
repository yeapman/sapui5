// review-modal.component.ts
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {ProductService} from '../../app/services/products.service';

@Component({
  selector: 'app-review-modal',
  templateUrl: './review-modal.component.html',
  styleUrls: ['./review-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class ReviewModalComponent {
  reviewForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ReviewModalComponent>,
    private productService: ProductService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.reviewForm = this.fb.group({
      rating: [0],
      comment: ['']
    });

    console.log('mydata', data)
  }

  setRating(rating: number): void {
    this.reviewForm.patchValue({ rating });
  }

  submitReview(): void {
    if (this.reviewForm.valid) {
      this.productService.postCommentAndRating(this.data, this.reviewForm.value).subscribe({
          next: (response) => {
            // Если пришёл успешный ответ (в том числе 201)
            console.log('Комментарий отправлен успешно', response);

            // Можно сделать, например, очистку формы или показать сообщение
          },
          error: (error) => {
            // Если произошла ошибка (например, 4xx или 5xx)
            console.error('Ошибка при отправке комментария', error);
            // Можно показать уведомление об ошибке
          }
        }
      )
      this.dialogRef.close(this.reviewForm.value);
    }
  }
}
