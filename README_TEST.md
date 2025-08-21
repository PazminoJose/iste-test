# ISTE — Prueba Técnica Full-Stack (Variante A)

**Tiempo:** 90 minutos (proctorizado).  
**Entrega:** Sube un ZIP con tu solución (código + README) y, si usas Git, el link al PR.

## Contexto
Trabajamos con matrículas y pagos de estudiantes. Tienes un dataset SQLite listo (`./db/iste_exam.sqlite`) para el período **2025-1**.

## Tareas (100 pts)

### A. Frontend Next.js (App Router) — 25 pts
Crea una página `/morosidad` con:
- Formulario: seleccionar **programa** y **periodo** (prellenado con `2025-1`).
- Tabla con resultados de morosidad: por programa y periodo (ver consulta en B).
- Validación (puede ser Zod/Yup) y manejo de estados/carga/errores.
> Si no puedes ejecutar Next, implementa el **componente y hooks** y explica cómo se integraría.

### B. SQL — 20 pts
Escribe una consulta SQL que retorne, **por programa**, para el periodo `2025-1`:
- `programa`, `alumnos_morosos` (con al menos un pago PENDING), `monto_pendiente_total`.
- Ordenar por `monto_pendiente_total` desc.
Guarda tu consulta en `./sql/morosidad.sql` y pega el resultado en el README.

### C. API (Node/Next Route Handler o Express) — 25 pts
Implementa `/api/pagos/[cedula]` que devuelva JSON con:
- `cedula`, `periodo`, `pagos`: lista con `{ amount, status, date }`.
- `resumen`: `{ totalPagado, totalPendiente, estaAlDia }` (estaAlDia = sin PENDING en el periodo).
Usa el **SQLite** provisto. Prueba con **UNA** de estas cédulas: `5388881743`, `4279667731`, `2370761214`.

### D. DevOps/Seguridad — 15 pts
- Usa variables de entorno (`.env`) para la ruta de la base de datos y secretos ficticios de SFTP.
- Escribe en el README cómo gestionarías **SFTP** para intercambio bancario **sin exponer claves** (ej.: clave privada, `known_hosts`, rotación).

### E. Git/Documentación — 15 pts
- Crea un **PR** desde una rama `feature/prueba-tecnica` y describe: enfoque, supuestos, cómo correrlo.
- README claro: versiones, comandos y **limitaciones**.

## Requisitos
- Node 18+, SQLite3, Git.
- Puedes usar: Next.js/Express, Prisma/knex/sqlite3, Zod/Yup.
- **No** subir `.env` reales ni claves. Incluye `.env.example`.

## Estructura sugerida
/
  src/ (o app/ si Next)
  sql/morosidad.sql
  db/iste_exam.sqlite
  .env.example
  README.md
