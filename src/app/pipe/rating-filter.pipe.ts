import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingFilter',
  standalone: false
})
export class RatingFilterPipe implements PipeTransform {
  transform(items: any[], rating: string): any[] {
    if (!items || !rating) {
      return items;
    }

    switch (rating) {
      case 'any':
        return items;
      case '3+':
        return items.filter(item => item.rating >= 3);
      case '4+':
        return items.filter(item => item.rating >= 4);
      case '4.5+':
        return items.filter(item => item.rating >= 4.5);
      default:
        return items;
    }
  }
}
