import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, shareReplay } from 'rxjs/operators';

import { CharacterRepository } from '../domain/ports/character.repository';
import { Character, PaginatedResult } from '../domain/models/character.model';

const API_BASE_URL = 'https://rickandmortyapi.com/api';

/**
 * Implementación de infraestructura de CharacterRepository.
 * Maneja la comunicación HTTP con la API de Rick & Morty,
 * incluyendo caché con shareReplay y manejo de errores centralizado.
 */
@Injectable()
export class CharacterApiRepository extends CharacterRepository {
  private readonly http = inject(HttpClient);

  /** Caché en memoria: número de página → Observable almacenado */
  private readonly cache = new Map<number, Observable<PaginatedResult<Character>>>();

  override getAll(page: number = 1): Observable<PaginatedResult<Character>> {
    const cached = this.cache.get(page);
    if (cached) {
      return cached;
    }

    const request$ = this.http
      .get<PaginatedResult<Character>>(`${API_BASE_URL}/character`, {
        params: { page: page.toString() },
      })
      .pipe(
        shareReplay({ bufferSize: 1, refCount: true }),
        catchError((error: HttpErrorResponse) => this.handleError(error)),
      );

    this.cache.set(page, request$);
    return request$;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message: string;

    if (error.status === 0) {
      message = 'No se pudo conectar con el servidor. Verifica tu conexión a internet.';
    } else if (error.status === 404) {
      message = 'No se encontraron personajes con los criterios indicados.';
    } else if (error.status >= 500) {
      message = 'Error en el servidor de Rick & Morty. Intenta más tarde.';
    } else {
      message = `Error inesperado: ${error.message}`;
    }

    console.error(`[CharacterApiRepository] ${error.status}: ${message}`);
    return throwError(() => ({ status: error.status, message }));
  }
}
