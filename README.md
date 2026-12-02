# RolLinea — juego de rol online sencillo

Propuesta y prototipo navegable para el proyecto de fin de curso **Rol en línea**. El objetivo es ayudar a un grupo pequeño a crear una campaña, invitar a sus amistades y continuar una partida de rol de mesa aunque no pueda reunirse en persona.

## Entregables

- **Presentación del proyecto (3 páginas):** [`docs/presentacion-proyecto.html`](docs/presentacion-proyecto.html). Se puede abrir en el navegador e imprimir o guardar como PDF.
- **Mock-up interactivo:** [`index.html`](index.html), con estética de taberna fantástica, 15 pantallas diferenciadas, anotación de cada pantalla y mapa de navegación. En la mesa se puede elegir entre cuatro mapas cenitales predefinidos: las ruinas de referencia, un claro del bosque, una cripta y una taberna. Cada mapa mantiene la cuadrícula y permite mover el personaje a una de las cuatro casillas ortogonalmente adyacentes por cada punto de movimiento. La paleta está en [`theme-tavern.css`](theme-tavern.css).
- La maqueta permite recorrer el flujo principal: **Bienvenida → Iniciar sesión/registro → Mis campañas → Crear campaña → Detalle → Sala de espera → Mesa de juego**. También incluye rutas para descubrir o unirse a partidas, consultar/editar la ficha, usar el diario, ver el perfil y cambiar ajustes.

## Ver el prototipo

No requiere instalar dependencias. Desde la raíz del repositorio, ejecuta:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Después abre `http://localhost:4173` en el navegador. En Arena, la vista previa se sirve desde el puerto expuesto por el entorno.

## Alcance de esta maqueta

Es una **fase de diseño**, no la aplicación final: HTML, CSS y JavaScript local, sin cuentas reales, backend, base de datos ni conexión multiusuario. Formularios, chat, filtros, tiradas y movimiento por el mapa sirven para demostrar la navegación y simulan sus respuestas en el navegador. El documento propone como dirección futura una web responsive/PWA con React y TypeScript, Node.js/Express, PostgreSQL y comunicación en tiempo real para chat y dados.
