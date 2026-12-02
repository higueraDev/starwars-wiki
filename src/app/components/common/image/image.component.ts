import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-image',
  templateUrl: './image.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./image.component.scss'],
})
export class ImageComponent {
  @Input() img: string = '';
  @Input() wPercentage: number = 100;
}
