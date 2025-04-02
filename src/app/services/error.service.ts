// error.service.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' }) // <-- Обязательно!
export class ErrorService {
  private errorSubject = new Subject<{ code: string; message: string }>();

  // Делаем observable публичным
  public error$ = this.errorSubject.asObservable();

  showError(code: string, message: string): void {
    console.log('Dispatching error:', code, message); // <-- Добавляем лог
    this.errorSubject.next({ code, message });
  }
}
