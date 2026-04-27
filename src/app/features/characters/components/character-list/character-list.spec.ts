import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { CharacterList } from './character-list';
import { CharacterListService } from '../../application';
import { signal } from '@angular/core';
import { Character } from '../../domain/models/character.model';

describe('CharacterList', () => {
  let component: CharacterList;
  let fixture: ComponentFixture<CharacterList>;
  let mockService: any;

  const mockCharacters: Character[] = [
    { id: 1, name: 'Rick', status: 'Alive', species: 'Human' } as Character,
    { id: 2, name: 'Morty', status: 'Alive', species: 'Human' } as Character,
    { id: 3, name: 'Birdperson', status: 'Dead', species: 'Alien' } as Character,
  ];

  beforeEach(async () => {
    mockService = {
      loadPage: vi.fn(),
      nextPage: vi.fn(),
      previousPage: vi.fn(),
      refresh: vi.fn(),
      characters: signal(mockCharacters),
      paginationInfo: signal({ count: 3, pages: 1, next: null, prev: null }),
      loading: signal(false),
      error: signal(null),
      currentPage: signal(1),
    };

    await TestBed.configureTestingModule({
      imports: [CharacterList],
      providers: [
        { provide: CharacterListService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse correctamente e iniciar la carga de la página 1', () => {
    expect(component).toBeTruthy();
    expect(mockService.loadPage).toHaveBeenCalledWith(1);
  });

  it('debe agrupar personajes por especie correctamente', () => {
    const grouped = component['groupedCharacters']();
    
    expect(grouped.length).toBe(2);
    expect(grouped.find(g => g.species === 'Human')?.characters.length).toBe(2);
    expect(grouped.find(g => g.species === 'Alien')?.characters.length).toBe(1);
  });

  it('debe calcular las estadísticas de resumen correctamente', () => {
    const stats = component['summaryStats']();
    
    expect(stats.total).toBe(3);
    expect(stats.alive).toBe(2);
    expect(stats.dead).toBe(1);
  });

  it('debe llamar a nextPage cuando se solicita la siguiente página', () => {
    component.onNextPage();
    expect(mockService.nextPage).toHaveBeenCalled();
  });

  it('debe llamar a previousPage cuando se solicita la página anterior', () => {
    component.onPreviousPage();
    expect(mockService.previousPage).toHaveBeenCalled();
  });

  it('debe llamar a refresh cuando se solicita reintentar', () => {
    component.onRetry();
    expect(mockService.refresh).toHaveBeenCalled();
  });
});
