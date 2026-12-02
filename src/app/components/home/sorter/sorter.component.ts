import {
  Component,
  EventEmitter,
  Output,
  ChangeDetectionStrategy,
} from '@angular/core';
import { SortOptions } from '../../../models/enums/sort-options';
import { InterfaceFactoryService } from '../../../services/interface-factory.service';

@Component({
  standalone: false,
  selector: 'app-sorter',
  templateUrl: './sorter.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./sorter.component.scss'],
})
export class SorterComponent {
  public isAsc: boolean = true;
  public sort: SortOptions = SortOptions.RELEASE;
  public sortOptions: SortOptions[] = [];

  @Output() sortChanged = new EventEmitter<{ sort: string; isAsc: boolean }>();

  constructor() {
    const interfaceFactoryService: InterfaceFactoryService =
      new InterfaceFactoryService();
    this.sortOptions = interfaceFactoryService.createArray(SortOptions);
  }

  onOrderChange() {
    this.toogleOrder();
    this.onSortChange();
  }

  onSortChange() {
    this.sortChanged.emit({ sort: this.sort, isAsc: this.isAsc });
  }

  toogleOrder() {
    this.isAsc = !this.isAsc;
  }
}
