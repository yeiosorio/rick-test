import { Injectable, inject, signal, computed } from '@angular/core';
import { tap, catchError, of } from 'rxjs';

import { CharacterRepository } from '../domain/ports/character.repository';
import { Character, PaginatedResult, PaginationInfo } from '../domain/models/character.model';

export interface CharacterListState {
  readonly characters: Character[];
  readonly paginationInfo: PaginationInfo | null;
  readonly currentPage: number;
  readonly loading: boolean;
  readonly error: string | null;
}

const INITIAL_STATE: CharacterListState = {
  characters: [],
  paginationInfo: null,
  currentPage: 1,
  loading: false,
  error: null,
};

/**
 * Servicio de aplicación (caso de uso) para listar personajes.
 */
@Injectable()
export class CharacterListService {
  private readonly repository = inject(CharacterRepository);

  private readonly state = signal<CharacterListState>(INITIAL_STATE);

  readonly characters = computed(() => this.state().characters);
  readonly paginationInfo = computed(() => this.state().paginationInfo);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly currentPage = computed(() => this.state().currentPage);

  /** Carga una página específica de personajes */
  loadPage(page: number): void {
    const currentState = this.state();

    // Prevenir peticiones redundantes
    if (currentState.loading) {
      return;
    }

    this.patchState({ loading: true, error: null });

    this.repository.getAll(page).pipe(
      tap((response: PaginatedResult<Character>) => {
        this.patchState({
          characters: response.results,
          paginationInfo: response.info,
          currentPage: page,
          loading: false,
          error: null,
        });
      }),
      catchError((err: { message: string }) => {
        this.patchState({
          loading: false,
          error: err.message ?? 'Error desconocido al cargar personajes.',
        });
        return of(null);
      }),
    ).subscribe();
  }

  /** Ir a la página siguiente si está disponible */
  nextPage(): void {
    const { currentPage, paginationInfo } = this.state();
    if (paginationInfo?.next) {
      this.loadPage(currentPage + 1);
    }
  }

  /** Ir a la página anterior si está disponible */
  previousPage(): void {
    const { currentPage } = this.state();
    if (currentPage > 1) {
      this.loadPage(currentPage - 1);
    }
  }

  /** Reiniciar el estado y volver a cargar la primera página */
  refresh(): void {
    this.state.set(INITIAL_STATE);
    this.loadPage(1);
  }

  private patchState(partial: Partial<CharacterListState>): void {
    this.state.update((currentState) => ({
      ...currentState,
      ...partial,
    }));
  }
}
