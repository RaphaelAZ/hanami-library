import { Component, EventEmitter, input, Input, Output, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { Size, Variant } from '../../../common/types';

type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  readonly size = input<Size>('md');
  readonly variant = input<Variant>('primary');
  readonly disabled = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly type = input<ButtonType>('button');

  @Output() clicked = new EventEmitter<void>();

  onClick(): void {
    if (this.disabled() || this.loading()) return;
    this.clicked.emit();
  }
}
