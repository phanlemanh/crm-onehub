### S4 round 1 — wf_e4ba56a0-4bc (23 agent, 122,239 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:node _acceptance/nang-kit-3-3-0/rang/the | claude-haiku-5-5 | 38 | 40,475 | 76 | 2,994,541 | 3763 |
| review:bugs | claude-opus-5-5 | 12 | 12,089 | 24 | 1,006,572 | 144 |
| review:conventions | claude-opus-5-5 | 21 | 9,335 | 42 | 1,787,369 | 229 |
| machine:node _acceptance/nang-kit-3-3-0/rang/doi | claude-haiku-5-5 | 8 | 8,072 | 16 | 446,013 | 614 |
| machine:bun run test -- --filter=api | claude-haiku-5-5 | 17 | 8,054 | 34 | 963,241 | 1793 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,811 | 4 | 68,235 | 43 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,570 | 6 | 134,847 | 139 |
| review:measurement | claude-opus-5-5 | 6 | 6,382 | 12 | 413,035 | 77 |
| machine:node _acceptance/nang-kit-3-3-0/rang/luo | claude-haiku-5-5 | 5 | 4,640 | 10 | 247,123 | 312 |
| machine:bun run test -- --filter=app --filter=@c | claude-haiku-5-5 | 8 | 4,292 | 16 | 373,594 | 1012 |
| machine:node _acceptance/nang-kit-3-3-0/rang/cai | claude-haiku-5-5 | 3 | 2,514 | 6 | 120,466 | 25 |
| machine:node _acceptance/nang-kit-3-3-0/rang/ban | claude-haiku-5-5 | 3 | 2,168 | 6 | 120,386 | 31 |
| machine:bunx turbo run lint --force | claude-haiku-5-5 | 2 | 1,560 | 4 | 56,727 | 11 |
| refute:luoi-pr.mjs | claude-sonnet-5-5 | 4 | 1,294 | 8 | 175,608 | 16 |
| refute:luoi-pr.mjs | claude-sonnet-5-5 | 3 | 1,136 | 6 | 112,355 | 13 |
| machine:bun run test -- --filter=agent-okr --fil | claude-haiku-5-5 | 2 | 1,122 | 4 | 56,782 | 94 |
| triage | claude-sonnet-5-5 | 2 | 1,109 | 4 | 55,375 | 11 |
| machine:bun run test -- --filter=agent --filter= | claude-haiku-5-5 | 2 | 807 | 4 | 6,762 | 383 |
| machine:node scripts/product-map.mjs --root . -- | claude-haiku-5-5 | 2 | 692 | 4 | 56,738 | 98 |
| machine:node --test _acceptance/nang-kit-3-3-0/t | claude-haiku-5-5 | 2 | 630 | 4 | 56,762 | 56 |
| machine:bunx turbo run build --force | claude-haiku-5-5 | 2 | 585 | 4 | 56,725 | 35 |
| machine:bun run lint:slop | claude-haiku-5-5 | 2 | 538 | 4 | 56,721 | 9 |
| capture:provenance | claude-sonnet-5-5 | 2 | 364 | 4 | 52,129 | 6 |


wall: 3842s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 14 | 76,149 | 5,612,581 | 3763 | 09:19:18 | 10:22:01 |
| review | 3 | 27,806 | 3,206,976 | 229 | 09:19:18 | 09:23:07 |
| baseline | 1 | 6,570 | 134,847 | 140 | 09:19:18 | 09:21:38 |
| triage | 1 | 1,109 | 55,375 | 11 | 10:22:01 | 10:22:12 |
| refute | 2 | 2,430 | 287,963 | 18 | 10:22:12 | 10:22:30 |
| capture | 1 | 364 | 52,129 | 6 | 10:22:30 | 10:22:36 |
| synthesize | 1 | 7,811 | 68,235 | 43 | 10:22:36 | 10:23:20 |

- **claude-haiku-5-5**: 14 agent · 96 calls · out 76,149 · in 192 · cache_read 5,612,581 · cache_create 1,021,700
- **claude-opus-5-5**: 3 agent · 39 calls · out 27,806 · in 78 · cache_read 3,206,976 · cache_create 322,074
- **claude-sonnet-5-5**: 6 agent · 16 calls · out 18,284 · in 32 · cache_read 598,549 · cache_create 394,482

### S4 round 2 — wf_c9e35f32-21c (21 agent, 96,094 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:node _acceptance/nang-kit-3-3-0/rang/the | claude-haiku-5-5 | 36 | 37,914 | 72 | 2,797,482 | 3512 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,876 | 4 | 69,761 | 39 |
| machine:node _acceptance/nang-kit-3-3-0/rang/doi | claude-haiku-5-5 | 7 | 6,582 | 14 | 378,942 | 445 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,570 | 6 | 131,546 | 125 |
| review:bugs | claude-opus-5-5 | 13 | 5,562 | 26 | 851,224 | 115 |
| machine:bun run test -- --filter=api | claude-haiku-5-5 | 11 | 4,952 | 22 | 559,567 | 1209 |
| machine:node _acceptance/nang-kit-3-3-0/rang/luo | claude-haiku-5-5 | 5 | 4,110 | 10 | 247,485 | 316 |
| review:measurement | claude-opus-5-5 | 6 | 3,257 | 12 | 321,634 | 45 |
| review:conventions | claude-opus-5-5 | 6 | 3,147 | 12 | 324,791 | 41 |
| machine:bun run test -- --filter=app --filter=@c | claude-haiku-5-5 | 2 | 2,574 | 4 | 6,762 | 543 |
| machine:node _acceptance/nang-kit-3-3-0/rang/cai | claude-haiku-5-5 | 3 | 2,468 | 6 | 120,597 | 17 |
| machine:node _acceptance/nang-kit-3-3-0/rang/ban | claude-haiku-5-5 | 3 | 2,256 | 6 | 120,709 | 22 |
| machine:bun run test -- --filter=agent-okr --fil | claude-haiku-5-5 | 2 | 2,242 | 4 | 56,877 | 51 |
| triage | claude-sonnet-5-5 | 3 | 2,020 | 6 | 119,163 | 18 |
| machine:bunx turbo run lint --force | claude-haiku-5-5 | 2 | 1,799 | 4 | 56,822 | 12 |
| machine:node --test _acceptance/nang-kit-3-3-0/t | claude-haiku-5-5 | 2 | 910 | 4 | 56,857 | 42 |
| machine:bun run test -- --filter=agent --filter= | claude-haiku-5-5 | 2 | 706 | 4 | 6,762 | 592 |
| machine:bunx turbo run build --force | claude-haiku-5-5 | 2 | 625 | 4 | 56,820 | 41 |
| machine:bun run lint:slop | claude-haiku-5-5 | 2 | 563 | 4 | 56,816 | 19 |
| machine:node scripts/product-map.mjs --root . -- | claude-haiku-5-5 | 2 | 521 | 4 | 56,833 | 82 |
| capture:provenance | claude-sonnet-5-5 | 2 | 440 | 4 | 52,224 | 9 |


wall: 3580s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 14 | 68,222 | 4,579,331 | 3514 | 10:51:05 | 11:49:39 |
| baseline | 1 | 6,570 | 131,546 | 125 | 10:51:05 | 10:53:10 |
| review | 3 | 11,966 | 1,497,649 | 117 | 10:51:05 | 10:53:02 |
| triage | 1 | 2,020 | 119,163 | 18 | 11:49:39 | 11:49:57 |
| capture | 1 | 440 | 52,224 | 9 | 11:49:57 | 11:50:06 |
| synthesize | 1 | 6,876 | 69,761 | 39 | 11:50:06 | 11:50:46 |

- **claude-haiku-5-5**: 14 agent · 81 calls · out 68,222 · in 162 · cache_read 4,579,331 · cache_create 1,012,472
- **claude-sonnet-5-5**: 4 agent · 10 calls · out 15,906 · in 20 · cache_read 372,694 · cache_create 278,821
- **claude-opus-5-5**: 3 agent · 25 calls · out 11,966 · in 50 · cache_read 1,497,649 · cache_create 219,136

### S4 round 3 — wf_501a6c33-1e2 (20 agent, 72,189 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:node _acceptance/nang-kit-3-3-0/rang/the | claude-haiku-5-5 | 28 | 29,772 | 56 | 2,037,271 | 2763 |
| review:bugs | claude-opus-5-5 | 11 | 7,268 | 22 | 762,737 | 93 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,799 | 4 | 67,081 | 32 |
| machine:node _acceptance/nang-kit-3-3-0/rang/doi | claude-haiku-5-5 | 5 | 4,493 | 10 | 247,933 | 238 |
| review:measurement | claude-opus-5-5 | 8 | 4,051 | 16 | 480,977 | 58 |
| machine:node _acceptance/nang-kit-3-3-0/rang/luo | claude-haiku-5-5 | 4 | 2,986 | 8 | 183,628 | 195 |
| machine:node _acceptance/nang-kit-3-3-0/rang/cai | claude-haiku-5-5 | 3 | 2,469 | 6 | 120,690 | 17 |
| machine:bun run test -- --filter=app --filter=@c | claude-haiku-5-5 | 5 | 2,431 | 10 | 188,483 | 761 |
| machine:node _acceptance/nang-kit-3-3-0/rang/ban | claude-haiku-5-5 | 3 | 2,217 | 6 | 120,751 | 19 |
| review:conventions | claude-opus-5-5 | 4 | 2,159 | 8 | 180,988 | 29 |
| machine:bun run test -- --filter=api | claude-haiku-5-5 | 5 | 1,998 | 10 | 188,177 | 770 |
| triage | claude-sonnet-5-5 | 2 | 1,373 | 4 | 55,412 | 13 |
| machine:bun run test -- --filter=agent --filter= | claude-haiku-5-5 | 2 | 872 | 4 | 6,762 | 381 |
| machine:node --test _acceptance/nang-kit-3-3-0/t | claude-haiku-5-5 | 2 | 798 | 4 | 56,919 | 37 |
| machine:bun run test -- --filter=agent-okr --fil | claude-haiku-5-5 | 2 | 704 | 4 | 56,939 | 117 |
| machine:bunx turbo run build --force | claude-haiku-5-5 | 2 | 692 | 4 | 56,882 | 29 |
| machine:bunx turbo run lint --force | claude-haiku-5-5 | 2 | 625 | 4 | 56,884 | 8 |
| machine:bun run lint:slop | claude-haiku-5-5 | 2 | 520 | 4 | 56,878 | 8 |
| machine:node scripts/product-map.mjs --root . -- | claude-haiku-5-5 | 2 | 517 | 4 | 56,895 | 76 |
| capture:provenance | claude-sonnet-5-5 | 2 | 445 | 4 | 52,286 | 8 |


wall: 2818s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 14 | 51,094 | 3,435,092 | 2765 | 12:04:57 | 12:51:02 |
| review | 3 | 13,478 | 1,424,702 | 95 | 12:04:57 | 12:06:32 |
| triage | 1 | 1,373 | 55,412 | 13 | 12:51:02 | 12:51:14 |
| capture | 1 | 445 | 52,286 | 8 | 12:51:14 | 12:51:22 |
| synthesize | 1 | 5,799 | 67,081 | 32 | 12:51:23 | 12:51:55 |

- **claude-haiku-5-5**: 14 agent · 67 calls · out 51,094 · in 134 · cache_read 3,435,092 · cache_create 1,001,432
- **claude-opus-5-5**: 3 agent · 23 calls · out 13,478 · in 46 · cache_read 1,424,702 · cache_create 230,492
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 7,617 · in 12 · cache_read 174,779 · cache_create 203,746

