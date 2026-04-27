import { Observable } from 'rxjs';
import { Character, PaginatedResult } from '../models/character.model';

/**
 * Puerto (interfaz abstracta) para el repositorio de Personajes.
 * Define el contrato que cualquier implementación de infraestructura debe cumplir
 */
export abstract class CharacterRepository {
  abstract getAll(page: number): Observable<PaginatedResult<Character>>;
}
