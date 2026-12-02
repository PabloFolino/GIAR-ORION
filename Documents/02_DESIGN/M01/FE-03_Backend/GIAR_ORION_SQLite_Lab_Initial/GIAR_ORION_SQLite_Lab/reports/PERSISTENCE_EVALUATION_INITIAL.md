# GIAR-ORION — Evaluación experimental inicial SQLite

Fecha UTC: 2026-11-17T14:25:06.014112+00:00

## Entorno
- Plataforma: Linux-6.18.57-x86_64-with-glibc2.41
- Python: 3.13.5
- SQLite: 3.46.1

## PERSIST-01/02 — Escrituras concurrentes y FULL/NORMAL

| synchronous | procesos | filas esperadas | persistidas | errores | eventos/s | media ms | p95 ms | p99 ms | integrity_check |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| FULL | 4 | 1200 | 1200 | 0 | 2806.91 | 0.841 | 0.4914 | 0.7037 | ok |
| NORMAL | 4 | 1200 | 1200 | 0 | 15518.09 | 0.0817 | 0.0419 | 0.2679 | ok |

## PERSIST-03 — Idempotencia concurrente
- Mismo fingerprint: 1 registro(s); 1 ID(s) de operación distintos devueltos.
- Fingerprints diferentes: 1 registro(s); 1 ID(s) de operación distintos devueltos.
- Resultados (fingerprints diferentes): ["REUSED", "REUSED", "REUSED", "CREATED", "REUSED", "REUSED", "CONFLICT", "CONFLICT", "CONFLICT", "CONFLICT", "CONFLICT", "CONFLICT"]

## PERSIST-04 — Restricciones iniciales A3
- event_id duplicado rechazado: True
- sequence duplicada por operation_id rechazada: True

## Limitaciones
- Hosted environment results do not represent the user's Windows 11 or Ubuntu hardware.
- Process termination, OS crash, power loss and storage corruption were not tested.
- FULL/NORMAL comparison covers this workload only and does not establish every durability guarantee.
- PERSIST-03 validates a SQLite transaction pattern, not the production Backend.
- PERSIST-04 tests uniqueness constraints only, not sequence reconciliation.

## Interpretación
Resultados preliminares de laboratorio; no constituyen aprobación de SQLite ni validación del Backend GIAR-ORION.