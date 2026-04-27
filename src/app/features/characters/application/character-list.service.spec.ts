import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { CharacterListService } from './character-list.service';
import { CharacterRepository } from '../domain/ports/character.repository';
import { PaginatedResult, Character } from '../domain/models/character.model';

describe('CharacterListService', () => {
  let service: CharacterListService;
  let repositoryMock: any;

  const mockCharacters: Character[] = [
    { id: 1, name: 'Rick', status: 'Alive', species: 'Human' } as Character,
    { id: 2, name: 'Morty', status: 'Alive', species: 'Human' } as Character,
    { id: 3, name: 'Summer', status: 'Dead', species: 'Human' } as Character,
  ];

  const mockResponse: PaginatedResult<Character> = {
    info: { count: 3, pages: 1, next: null, prev: null },
    results: mockCharacters,
  };

  beforeEach(() => {
    repositoryMock = {
      getAll: vi.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        CharacterListService,
        { provide: CharacterRepository, useValue: repositoryMock }
      ],
    });

    service = TestBed.inject(CharacterListService);
  });

  it('debe inicializarse con el estado inicial', () => {
    expect(service.characters()).toEqual([]);
    expect(service.loading()).toBe(false);
    expect(service.currentPage()).toBe(1);
    expect(service.error()).toBeNull();
  });

  it('debe cargar personajes exitosamente', () => {
    repositoryMock.getAll.mockReturnValue(of(mockResponse));

    service.loadPage(1);

    expect(service.characters()).toEqual(mockCharacters);
    expect(service.loading()).toBe(false);
    expect(service.paginationInfo()).toEqual(mockResponse.info);
    expect(repositoryMock.getAll).toHaveBeenCalledWith(1);
  });

  it('debe manejar errores al cargar personajes', () => {
    const errorMsg = 'Error de conexión';
    repositoryMock.getAll.mockReturnValue(throwError(() => ({ message: errorMsg })));

    service.loadPage(1);

    expect(service.loading()).toBe(false);
    expect(service.error()).toBe(errorMsg);
    expect(service.characters()).toEqual([]);
  });

  it('debe avanzar a la siguiente página si está disponible', () => {
    const mockWithNext: PaginatedResult<Character> = {
      ...mockResponse,
      info: { ...mockResponse.info, next: 'url-to-next' }
    };
    repositoryMock.getAll.mockReturnValue(of(mockWithNext));

    service.loadPage(1);
    service.nextPage();

    expect(repositoryMock.getAll).toHaveBeenCalledWith(2);
  });

  it('debe retroceder a la página anterior si es posible', () => {
    repositoryMock.getAll.mockReturnValue(of(mockResponse));

    service.loadPage(2);
    service.previousPage();

    expect(repositoryMock.getAll).toHaveBeenCalledWith(1);
  });

  it('debe reiniciar el estado al llamar a refresh', () => {
    repositoryMock.getAll.mockReturnValue(of(mockResponse));

    service.loadPage(2);
    service.refresh();

    expect(service.currentPage()).toBe(1);
    expect(repositoryMock.getAll).toHaveBeenCalledWith(1);
  });
});
