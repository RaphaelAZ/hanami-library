import { Component } from '@angular/core';
import { ButtonComponent } from 'hanami-ui';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonPageComponent {
  onButtonClick(): void {
    console.log('Bouton cliqué !');
  }
}

