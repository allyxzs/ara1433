<p align="center"><img src="assets/demo.gif" alt="ARA 1433 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1433 logo" width="120"></p>

# ARA 1433 — SETI Signal Lab

**Espectrograma en cascada, candidatos sintéticos y la disciplina de llamar RFI por su nombre.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1433/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1433 es un laboratorio SETI sobre candidatos de radio sintéticos. Cada señal (frecuencia, deriva, SNR, ancho de banda, repeticiones) recibe una puntuación heurística didáctica: bonificación por banda estrecha, deriva plausible, repeticiones y cercanía a la línea del hidrógeno, y penalizaciones por bandas de interferencia conocidas y deriva implausible. Los umbrales que controlas deciden la clasificación candidato / observar / probable RFI.

- Espectrograma en cascada en vivo con líneas de candidatos en deriva
- Controles de umbral: SNR mínimo, deriva plausible máxima, puntuación mínima
- Filas por señal con puntuación y clase, mejor candidato destacado
- Gráfico de espectro con picos candidatos, generado por el código
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + local JSON API, deterministic offline demo

## Interfaz

![ARA 1433](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. Solo biblioteca estándar. (Node 22+ type stripping, zero dependencies)

```bash
./bin/ara1433 demo
./bin/ara1433 analyze exemplo/candidatos.json
./bin/ara1433 grafico assets/grafico.svg
./bin/ara1433 serve   # http://127.0.0.1:14330
make check
```

## Demo determinista

```text
ARA 1433 — SETI Signal Lab (demo, 2026-12-18)
- SYN-01 hydrogen drift · 1420.41 MHz       score 89 · SNR 24 · candidate
- SYN-02 narrow repeater · 1418.92 MHz      score 78 · SNR 18 · candidate
- SYN-05 weak narrowband · 1421.70 MHz      score 64 · SNR 9 · watch
- SYN-08 quiet drifter · 1665.40 MHz        score 63 · SNR 13 · watch
- SYN-06 broadband burst · 1450.30 MHz      score 15 · SNR 15 · rfi
- SYN-07 mains harmonic · 1200.05 MHz       score 2 · SNR 22 · rfi
- SYN-03 satellite pass · 1575.42 MHz       score 0 · SNR 31 · rfi
- SYN-04 radar sweep · 1300.00 MHz          score 0 · SNR 27 · rfi
8 signals · 2 candidates · 2 watch · 4 likely RFI · best score 89 at 1420.41 MHz
verdict: candidate
```

## Entrada de ejemplo

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1433","porta":14330}` |
| GET | `/api/demo` | resultado de la demo determinista |
| POST | `/api/analyze` | cálculo principal desde JSON |

## Pruebas

```bash
make check
```

Heurística de puntuación (candidato vs RFI), comportamiento de umbrales, validación, determinismo de la demo/gráfico, HTTP health/demo/analyze, diccionarios trilingües con claves idénticas y los tres README enlazándose.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:14330`, sin red externa, sin CDN, sin telemetría, sin cuenta. Tus datos nunca salen de esta máquina.

## Límites honestos

Toda señal es sintética y la puntuación es una heurística didáctica, no un pipeline de detección. Una puntuación alta no es evidencia de tecnología extraterrestre: los candidatos reales exigen reobservación, telescopios independientes, análisis forense de RFI y revisión por pares antes de cualquier afirmación pública.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Consulta [LICENSE](LICENSE).
