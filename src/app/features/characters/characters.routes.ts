import { Routes } from '@angular/router';

import { CharacterRepository } from './domain/ports/character.repository';
import { CharacterApiRepository } from './infrastructure/character-api.repository';
import { CharacterListService } from './application/character-list.service';

export const characterRoutes: Routes = [
  {
    path: '',
    providers: [
      { provide: CharacterRepository, useClass: CharacterApiRepository },
      CharacterListService,
    ],
    loadComponent: () =>
      import('./components/character-list/character-list').then(
        (m) => m.CharacterList
      ),
  },
];
