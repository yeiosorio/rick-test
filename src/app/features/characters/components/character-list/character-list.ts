import { Component, inject, OnInit, ChangeDetectionStrategy, computed } from '@angular/core';

import { CharacterListService } from '../../application';
import { Character } from '../../domain/models/character.model';

import { CharacterCard } from '../../shared/ui/character-card/character-card';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CharacterCard],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterList implements OnInit {
  protected readonly service = inject(CharacterListService);

  protected readonly characters = this.service.characters;
  protected readonly paginationInfo = this.service.paginationInfo;
  protected readonly loading = this.service.loading;
  protected readonly error = this.service.error;
  protected readonly currentPage = this.service.currentPage;

  protected readonly groupedCharacters = computed(() => {
    const chars = this.characters();
    const groups = new Map<string, Character[]>();
    for (const char of chars) {
      const species = char.species || 'Desconocida';
      if (!groups.has(species)) {
        groups.set(species, []);
      }
      groups.get(species)!.push(char);
    }
    return Array.from(groups.entries()).map(([species, characters]) => ({
      species,
      characters
    }));
  });

  protected readonly summaryStats = computed(() => {
    const chars = this.characters();
    return {
      total: chars.length,
      alive: chars.filter(c => c.status === 'Alive').length,
      dead: chars.filter(c => c.status === 'Dead').length,
    };
  });

  ngOnInit(): void {
    this.service.loadPage(1);
  }

  onNextPage(): void {
    this.service.nextPage();
  }

  onPreviousPage(): void {
    this.service.previousPage();
  }

  onRetry(): void {
    this.service.refresh();
  }
}
