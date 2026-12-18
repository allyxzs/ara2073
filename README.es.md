<p align="center"><img src="assets/demo.gif" alt="ARA 2073 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2073 logo" width="120"></p>

# ARA 2073 — Laboratorio de Futuros de Salud Vestible

**Futuros de sensado vestible con laboratorio de privacidad — solo en su máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2073/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 2073 es un laboratorio de privacidad para futuros de sensado vestible: describa sensores (corazón, sueño, actividad, ubicación, audio) con volumen de muestras, retención, procesamiento en el dispositivo y socios de compartición, y puntúa el riesgo de privacidad frente a la utilidad por sensor, con reducciones concretas.

- Riesgo de privacidad y utilidad por sensor con fórmula transparente
- Retención, compartición y procesamiento en el dispositivo entran en la puntuación
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 2073](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. TypeScript en Node 22+ con type stripping nativo, solo biblioteca estándar.

```bash
./bin/ara2073 demo
./bin/ara2073 assess exemplo/sensores.json
./bin/ara2073 grafico > assets/grafico.svg
./bin/ara2073 serve   # http://127.0.0.1:20730
make check
```

## Demo determinista

```text
ARA 2073 — Wearable Health Futures Lab (demo, 2026-12-18)
score 32.8
Demo lab, 5 sensors (2026-12-18) — Privacy score — high-exposure setup
- activity · risk 19.3 · utility 63.2 · 90d · on-device · 0 partner(s)
- heart · risk 35.4 · utility 98.7 · 90d · on-device · 0 partner(s)
- sleep · risk 81.4 · utility 63.2 · 365d · cloud · 1 partner(s)
- location · risk 100.0 · utility 49.2 · 730d · cloud · 3 partner(s)
- audio · risk 100.0 · utility 53.6 · 30d · cloud · 2 partner(s)
- Biggest reduction: location 100.0 -> 48.4 (on-device, no sharing, 30-day retention)
! Exploration lab only — not a medical device, diagnoses and monitors nothing.
! Privacy score is a teaching model, not a legal or security audit.
! Real exposure depends on each device's actual data policy and security.
```

## Ejemplo de entrada

Vea [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2073","porta":20730}` |
| GET | `/api/demo?lang=en\|pt\|es` | deterministic demo result |
| POST | `/api/assess` | evalúa sensores `{sensors:[{name,samples_per_day,retention_days,on_device,shared_partners}], lang}` o un perfil de sensor único |

## Pruebas

`make check` ejecuta la suite de pruebas (incluidas las comprobaciones trilingües de UI/README), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el comando del ejemplo.

## Privacidad

Funciona solo en `127.0.0.1:20730`. Sin red externa, sin CDN, sin telemetría, sin cuentas. Solo biblioteca estándar, cero dependencias. Sus datos nunca salen de esta máquina.

## Límites honestos

Solo un laboratorio de exploración — **no es un dispositivo médico**. No diagnostica, monitoriza ni trata ninguna condición, y la puntuación de privacidad es un modelo didáctico, no una auditoría legal ni de seguridad. Las decisiones de salud pertenecen a clínicos; las de privacidad merecen profesionales cualificados y la política de datos real de cada dispositivo.

## Licencia

MIT © 2026 allyxzs. Vea [LICENSE](LICENSE).
