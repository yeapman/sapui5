// current-strain.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-current-strain',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-strain.component.html',
  styleUrls: ['./current-strain.component.scss']
})
export class CurrentStrainComponent {
  strain = {
    id: '1',
    name: 'Example Strain',
    rating: 4.5,
    description: 'Premium quality cannabis strain',
    effects: ['Relaxing', 'Euphoric', 'Creative'],
    reviewCount: 42
  };
}
