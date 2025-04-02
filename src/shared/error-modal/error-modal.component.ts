import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import {ErrorService} from '../../app/services/error.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-error-modal',
  template: `
    <div class="modal-overlay" *ngIf="isVisible" (click)="hide()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Falsche E-Mail oder Passwort eingegeben</h2>
          <button class="close-btn" (click)="hide()">&times;</button>
        </div>
        <div class="modal-body">
          <p>{{errorMessage}}</p>
        </div>
      </div>
    </div>
  `,
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./error-modal.component.scss']
})
export class ErrorModalComponent implements OnInit, OnDestroy {
  isVisible = false;
  errorCode = '';
  errorMessage = '';

  private errorSub!: Subscription;

  constructor(private errorService: ErrorService) {}

  ngOnInit() {
    this.errorSub = this.errorService.error$.subscribe({
      next: error => this.show(error.code, error.message),
      error: err => console.error('Error stream error:', err)
    });
  }

  show(code: string, message: string) {
    this.errorCode = code;
    this.errorMessage = message;
    this.isVisible = true;

    // Автоматическое закрытие через 5 секунд
    setTimeout(() => this.hide(), 5000);
  }

  hide() {
    this.isVisible = false;
  }

  ngOnDestroy() {
    this.errorSub?.unsubscribe();
  }
}
