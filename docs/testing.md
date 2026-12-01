# Testing

Four layers, from fast to slow. Each one catches a different kind of break, so a change usually needs a test in the lowest layer that can see it.

| Layer | Where | Run it | In CI |
| --- | --- | --- | --- |
| Go unit and race tests | `server/**/*_test.go` | `make test` | required |
| Web unit tests (vitest) | `web/src/**/*.test.ts(x)` | `cd web && yarn test` | required, with a coverage floor |
| Web E2E, mocked API | `web/e2e/mock/*.spec.ts` | `cd web && yarn test:e2e` | required |
| Web E2E, real server | `web/e2e/real/*.spec.ts` | `make e2e-real` | advisory |

Not part of the gates: `web/e2e/live` (needs a running server and the network, `LIVE=1`) and `web/e2e/screenshots` (manual screenshot matrix).

## Before you push

```bash
make fmt-check lint test          # Go (add `make bench` when you touch server/torr, torrstor or web/api)
make web-check                    # web: typecheck, lint, vitest, i18n, mocked E2E
make check-all                    # everything required above
```

`make web-check` does not collect coverage. CI does, and fails when it drops below the floor (see below), so run `cd web && yarn test --coverage` if you removed or added a lot of code.

## Go

`make test` is the race gate: `go test -race` over every package except the generated Swagger docs, with a 70% total coverage floor (`.testcoverage.yml`). Offline torrent tests use the loopback harness in `server/torr/offlinetest`; do not add tests that need the public network, a real FUSE mount or a real `ffprobe`. Details and the lock-order rules are in [AGENTS.md](../AGENTS.md).

## Web unit tests

Vitest with Testing Library. A file is a pure-logic test (node) unless its first line is `// @vitest-environment happy-dom`. Helpers live in `web/src/test`:

- `renderWithProviders` / `renderWithApp`: React Query, i18n, and the dialog and toast contexts.
- `mockApi` (`routeApi`, `axiosError`) and `network` (`mockNetwork`): route requests by `METHOD /path`; an unrouted request fails the test.

Coverage is measured with v8 over `web/src`, excluding `src/index.tsx` (entrypoint) and `src/shared/testing`. `test.coverage.thresholds` in `web/vite.config.ts` is the floor (lines 91, statements 89, functions 85, branches 79). Raise it when coverage grows; do not lower it to land a change. Run `yarn test --coverage` locally; the HTML report is in `web/coverage/lcov-report/`.

## Web E2E (Playwright)

`@playwright/test`, configured in `web/playwright.config.ts` with one project per kind. Traces, screenshots and the HTML report go to `web/e2e/.artifacts`.

- **mock**: the embedded SPA (`server/web/pages/template/pages`) is served by a tiny static server and the API is stubbed with `page.route` (`web/e2e/fixtures/mocks.ts`). Fast and deterministic: layout, auth gate, settings dialog.
- **real**: starts the built `tmp/e2e/torrserver` plus a loopback seeder (`server/torr/offlinetest/e2e-seed`) and drives the UI against real streams. `make e2e-real` builds both binaries first; it needs `ffmpeg` for the video case. Specs use `useServer()` from `web/e2e/fixtures/test.ts`.
- **live**: `LIVE=1 TORRSERVER_URL=http://127.0.0.1:PORT yarn test:e2e:live`, or `scripts/live-torrent-check.sh`.
- **screenshots**: `yarn test:e2e:shots` attaches phone, tablet and desktop screenshots; set `TORRSERVER_URL` to shoot a running server instead of the mocks.

A test that fails only in CI: download the `web-e2e-mock-artifacts` or `e2e-real-artifacts` artifact and open the trace with `yarn playwright show-trace <trace.zip>`.

## What CI runs

`.github/workflows/ci.yml`, on push and pull request to `master`. `Changes filter` runs first and decides which jobs start. A pull request skips an area it did not touch (Go, web, GoReleaser); a push to master runs everything. A skipped job counts as passing for branch protection.

| Job | What it does |
| --- | --- |
| `Changes filter` | `dorny/paths-filter`; outputs `go`, `web`, `release`, `real`. `web` also matches `server/web/pages/**` (the mocked e2e serves the embedded copy). `Web build` and `Build` run when `go`, `web` or `release` matched (`packaging/` feeds the AppImage hook) |
| `Lint (Go)` | `golangci-lint fmt` (gofmt -s + goimports), `golangci-lint run`; version pinned in the workflow |
| `Race Tests & Coverage` | `go test -race` over every package and the 70% coverage gate; one job. A two-shard split was tried: with warm caches the shards took 100 s and 82 s and the merge job added about 18 s, so it was dropped for the simpler single job |
| `Benchmarks` | `make bench` and the history comparison; runs beside the race tests. The regression alert is advisory, a failed run is not |
| `GoReleaser config` | validates both GoReleaser files |
| `Web checks` | `yarn typecheck`, `yarn lint`, `yarn i18n:check` |
| `Web unit tests` | `yarn test --coverage`, enforcing the coverage floor, table in the job summary |
| `Web E2E (mocked)` | Playwright mock project |
| `Web build` | the one release-like `yarn build`; uploads `web/build` as the `web-dist` artifact (1 day) |
| `Web (typecheck lint test build)` | aggregate of the web jobs above; kept under its old name so an existing required-check rule keeps matching |
| `Build (linux amd64)` | downloads `web-dist`, embeds it with `gen_web.go`, runs GoReleaser with `--skip=before`; does not wait for lint or tests |
| `E2E (real server)` | downloads `web-dist`, builds the Go binaries with `make e2e-real-go`; runs only when the `real` filter matches; `continue-on-error`, not part of the gate |
| `CI gate` | passes when every job above except `E2E (real server)` succeeded or was skipped. Make this the required check |

Caches: `Build`, `E2E (real server)` and `Race Tests & Coverage` keep a Go build cache of their own (`actions/cache`, key `gobuild-<name>-<os>-<go>-<go.sum>-<sha>`, newest entry with the same prefix is restored); `web/node_modules` is cached by `yarn.lock`, and `yarn install` runs only on a miss. The `setup-go` module cache stays as before.

Shared steps live in `.github/actions/`: `setup-go` (pinned toolchain, optional per-job build cache that saves itself on success), `setup-web` (Node and `node_modules`) and `embed-web` (download `web-dist`, run `gen_web.go`). Every job has a `timeout-minutes`.

`make e2e-real` still builds the web itself (`webgen-clean`); CI skips that half through `make e2e-real-go`.

Benchmark swings past 200% are commented on the PR and do not fail CI: `-benchtime=200ms` on a shared runner moves that much.
