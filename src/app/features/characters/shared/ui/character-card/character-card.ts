import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { Character } from '../../../domain/models/character.model';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [],
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterCard {
  /** Los datos del personaje a mostrar */
  character = input.required<Character>();
}
