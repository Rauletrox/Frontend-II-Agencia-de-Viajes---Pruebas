# Creación de la Aplicación de Viaje - Rumbo

Aplicación de una agencia de viajes solicitada para el trabajo de la Semana 05. La aplicación que realicé fue el de un catálogo que muestra ciudades, países y actividades populares. La ficha de cada destino muestra vuelos y hoteles con fechas, se trabajó el valor de los precios en CLP y trambién implementé una disponibilidad simulada.

## Ejecutar

Requiere Node.js 22.13 o posterior de la rama 22, Node.js 24 o Node.js 26 en adelante.

```sh
npm ci
npm run dev
```

Abre http://127.0.0.1:5173. Express sirve las dos APIs y Vite sirve el frontend desde el mismo puerto. Para servir la compilación, ejecuta `npm run build` y después `npm start`. La variable `PORT` permite cambiar el puerto en ambos modos.

## Rutas y APIs

- `/` muestra el catálogo que obtiene de `GET /api/destinations`. Se puede buscar por ciudad o país.
- `/destinos/:destinationId` muestra la ficha del destino. React Router pasa el identificador a una consulta a `POST /graphql`.
- Los datos en memoria se definen en `server/data.js` y se reinician con el servidor.

Ejemplo para consultar GraphQL con variables:

```sh
curl http://127.0.0.1:5173/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"query Trip($id: ID!) { tripOptions(destinationId: $id) { flights { airline departureDate returnDate price seats } hotels { name checkIn checkOut nightlyPrice rooms } } }","variables":{"id":"paris"}}'
```

Fotografías de Unsplash, incluidas en `public/images/`.

## Semana 07 · Garantizando la calidad en componentes frontend

Instala las dependencias, revisa el código con ESLint y ejecuta las pruebas unitarias y de integración.

```sh
npm ci
npm run lint
npm test
npm run test:coverage
```

`jest.config.cjs` carga el entorno jsdom de `tests/environment.cjs` y ejecuta `tests/setup.js` antes de las pruebas. Jest usa `babel-jest` con `babel.config.cjs` para transformar JavaScript y JSX.

Las pruebas usan React Testing Library para comprobar la disponibilidad y los flujos de búsqueda, consulta de viajes y compra simulada. MSW intercepta `GET /api/destinations` y la consulta `TripOptions` de `POST /graphql`, con respuestas exitosas, vacías y de error. La suite se ejecuta sin iniciar Express.

Jest mide los archivos JavaScript y JSX de `src/` y exige un mínimo global del 60 % en sentencias, funciones y líneas. El reporte HTML se genera en `coverage/lcov-report/index.html`.

Resultado verificado con 11 pruebas aprobadas en 2 suites.

| Métrica | Cobertura global |
| --- | ---: |
| Sentencias (Stmts) | 95,34 % |
| Ramas (Branch) | 94,54 % |
| Funciones (Funcs) | 100 % |
| Líneas (Lines) | 97,01 % |

### Pruebas end-to-end con Cypress

Para que podamos hacer las pruebas, primero debemos inicia la aplicación con `npm run dev` y déjala activa. En otra terminal (Puede ser dentro del mismo vscode o desde la terminal del equipo pero dentro del proyecto), ejecuta `npm run test:e2e` para correr los cuatro casos en modo headless o `npm run test:e2e:open` para abrir Cypress en modo interactivo. Si npm omite la instalación del binario de Cypress, descárgalo con `npx cypress install`.

Cypress usa `http://127.0.0.1:5173` y se comunica con las APIs reales de Express. Los casos verifican el filtrado del catálogo, la navegación a vuelos y hoteles, la confirmación de una compra simulada con actualización de disponibilidad y la cancelación de una selección de asiento. Si inicias la aplicación en otro puerto, ajusta `CYPRESS_BASE_URL` al ejecutar Cypress.

Se puede ver que como resultado verificado con 4 pruebas E2E, tuvimos todas las pruebas aprobadas en Electron en modo headless. Si Cypress falla al arrancar con `MODULE_NOT_FOUND` desde una terminal que hereda `ELECTRON_RUN_AS_NODE`, en macOS o Linux ejecuta `env -u ELECTRON_RUN_AS_NODE npm run test:e2e` (Yo ocupo mac, por esa razón agregué este recordatorio que me dió la IA porque me presentó fallas al intentar de ejecutar).