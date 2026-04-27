/**
 * Entidades de dominio para el contexto delimitado de Personajes.
 * Estos modelos representan los objetos centrales de negocio,
 * desacoplados de cualquier infraestructura o formato de respuesta de API.
 */

export interface Character {
  readonly id: number;
  readonly name: string;
  readonly status: CharacterStatus;
  readonly species: string;
  readonly type: string;
  readonly gender: CharacterGender;
  readonly origin: CharacterLocation;
  readonly location: CharacterLocation;
  readonly image: string;
  readonly episode: string[];
  readonly url: string;
  readonly created: string;
}

export interface CharacterLocation {
  readonly name: string;
  readonly url: string;
}

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface PaginationInfo {
  readonly count: number;
  readonly pages: number;
  readonly next: string | null;
  readonly prev: string | null;
}

export interface PaginatedResult<T> {
  readonly info: PaginationInfo;
  readonly results: T[];
}
