# Rick & Morty Character App

Aplicación Angular para listar personajes de Rick & Morty, enfocada en el rendimiento, la mantenibilidad y las mejores prácticas.

## 🚀 Tecnologías y Estándares

- **Angular v21**: Utilizando componentes Standalone.
- **Angular Signals**: Gestión de estado reactiva y eficiente, eliminando la necesidad de `AsyncPipe` en la mayoría de las vistas.
- **Tailwind CSS**: Diseño minimalista y responsivo basado en utilidades.
- **DDD (Domain-Driven Design)**: Estructura orientada al dominio para separar la lógica de negocio de la infraestructura.
- **Arquitectura Basada en Features**: Organización de código por funcionalidades para facilitar la escalabilidad.

## 📁 Estructura del Proyecto

El código se organiza siguiendo principios de arquitectura limpia dentro de `src/app/features/characters`:

### 1. Domain (`/domain`)

Contiene la lógica central y las reglas de negocio, independiente de cualquier framework o API externa.

- **Models**: Interfaces y tipos que definen los datos (ej: `Character`).
- **Ports**: Interfaces abstractas (Repositorios) que definen el contrato de datos.

### 2. Application (`/application`)

Casos de uso y gestión de estado local.

- **Services**: Servicios que orquestan la lógica y exponen el estado mediante **Signals** (ej: `CharacterListService`).

### 3. Infrastructure (`/infrastructure`)

Implementaciones técnicas de los puertos del dominio.

- **Repositories**: Clases que realizan las peticiones HTTP reales a la API y manejan la caché/errores.

### 4. Components (`/components`)

Componentes de página o contenedores de "pantalla completa" (Smart Components).

### 5. Shared UI (`/shared/ui`)

Componentes de presentación reutilizables dentro de la funcionalidad (Dumb Components, ej: `CharacterCard`).

## 🛠️ Comandos Útiles

### Servidor de Desarrollo

```bash
ng serve
```

Navega a `http://localhost:4200/`.

### Construcción (Build)

```bash
ng build
```

### Tests Unitarios

```bash
ng test
```

Se han implementado pruebas unitarias utilizando Jasmine y Karma:

- **Application Services**: Pruebas de lógica de estado, manejo de errores.
- **Components**: Pruebas de renderizado, agrupamiento (computed signals) y respuestas a eventos de usuario.
- **Mocks**: Uso de `jasmine.SpyObj` para aislar las pruebas de dependencias externas.

## ✒️ Notas de Implementación

- Se prioriza la **Detección de Cambios OnPush** para optimizar el rendimiento.
- El manejo de errores es centralizado en la capa de infraestructura.
- La persistencia y caché de peticiones se maneja mediante RxJS en la capa de infraestructura, mientras que la vista consume señales puras.
