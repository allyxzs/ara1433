<p align="center"><img src="assets/demo.gif" alt="ARA 1433 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1433 logo" width="120"></p>

# ARA 1433 — SETI Signal Lab

**Espectrograma em cascata, candidatos sintéticos e a disciplina de chamar RFI pelo nome.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1433/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1433 é um laboratório SETI sobre candidatos de rádio sintéticos. Cada sinal (frequência, deriva, SNR, largura de banda, repetições) recebe uma pontuação heurística didática: bônus por banda estreita, deriva plausível, repetições e proximidade da linha do hidrogênio, e penalidades por faixas de interferência conhecidas e deriva implausível. Limiares sob seu controle decidem a triagem candidato / observar / provável RFI.

- Espectrograma em cascata ao vivo com linhas de candidatos em deriva
- Controles de limiar: SNR mínimo, deriva plausível máxima, pontuação mínima
- Linhas por sinal com pontuação e classe de triagem, melhor candidato em destaque
- Gráfico de espectro com picos candidatos, gerado pelo código
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + local JSON API, deterministic offline demo

## Interface

![ARA 1433](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (Node 22+ type stripping, zero dependencies)

```bash
./bin/ara1433 demo
./bin/ara1433 analyze exemplo/candidatos.json
./bin/ara1433 grafico assets/grafico.svg
./bin/ara1433 serve   # http://127.0.0.1:14330
make check
```

## Demo determinística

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

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1433","porta":14330}` |
| GET | `/api/demo` | resultado da demo determinística |
| POST | `/api/analyze` | cálculo principal a partir de JSON |

## Testes

```bash
make check
```

Heurística de pontuação (candidato vs RFI), comportamento dos limiares, validação, determinismo da demo/gráfico, HTTP health/demo/analyze, dicionários trilíngues com chaves idênticas e os três READMEs se linkando.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:14330`, sem rede externa, sem CDN, sem telemetria, sem conta. Suas entradas nunca saem desta máquina.

## Limites honestos

Todo sinal é sintético e a pontuação é heurística didática, não um pipeline de detecção. Pontuação alta não é evidência de tecnologia extraterrestre: candidatos reais exigem reobservação, telescópios independentes, perícia de RFI e revisão por pares antes de qualquer afirmação pública.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
