<p align="center"><img src="assets/demo.gif" alt="ARA 2073 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2073 logo" width="120"></p>

# ARA 2073 — Laboratório de Futuros de Saúde Vestível

**Futuros de sensoriamento vestível com laboratório de privacidade — só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2073/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 2073 é um laboratório de privacidade para futuros de sensoriamento vestível: descreva sensores (coração, sono, atividade, localização, áudio) com volume de amostras, retenção, processamento no aparelho e parceiros de compartilhamento, e ele pontua risco de privacidade versus utilidade por sensor, com reduções concretas.

- Risco de privacidade e utilidade por sensor com fórmula transparente
- Retenção, compartilhamento e processamento no aparelho entram no escore
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 2073](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. TypeScript no Node 22+ com type stripping nativo, só biblioteca padrão.

```bash
./bin/ara2073 demo
./bin/ara2073 assess exemplo/sensores.json
./bin/ara2073 grafico > assets/grafico.svg
./bin/ara2073 serve   # http://127.0.0.1:20730
make check
```

## Demo determinística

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

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2073","porta":20730}` |
| GET | `/api/demo?lang=en\|pt\|es` | deterministic demo result |
| POST | `/api/assess` | avalia sensores `{sensors:[{name,samples_per_day,retention_days,on_device,shared_partners}], lang}` ou um perfil de sensor único |

## Testes

`make check` roda a suíte de testes (incluindo as checagens trilíngues de UI/README), regenera o gráfico e compara byte a byte, e executa a demo e o comando do exemplo.

## Privacidade

Roda só em `127.0.0.1:20730`. Sem rede externa, sem CDN, sem telemetria, sem contas. Só biblioteca padrão, zero dependências. Suas entradas nunca saem desta máquina.

## Limites honestos

Apenas laboratório de exploração — **não é dispositivo médico**. Não diagnostica, monitora nem trata nenhuma condição, e o escore de privacidade é um modelo didático, não auditoria jurídica ou de segurança. Decisões de saúde pertencem a clínicos; decisões de privacidade merecem profissionais qualificados e a política de dados real de cada aparelho.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
