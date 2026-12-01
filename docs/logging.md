# Logging

TorrServer writes one log with levels, a subsystem name and `key=value` fields. The BitTorrent client, DHT and DLNA write to the same log.

## Levels and format

- `--loglevel` (`TS_LOG_LEVEL` in Docker): `debug`, `info` (default), `warn`, `error` or `none`.
- `--logformat` (`TS_LOG_FORMAT`): `text` (default) or `json`.
- `--logpath` / `-l` (`TS_LOG_PATH`): log file. Without it the log goes to stderr.
- `--logmaxsize` (`TS_LOG_MAX_SIZE`, MiB, default 50) and `--logkeep` (`TS_LOG_KEEP`, default 3): when the file reaches the size it becomes `<file>.1`, the older ones shift up, and the one past `--logkeep` is deleted.

The debug setting in the web UI raises the level to `debug` and back to `info`, unless `--loglevel` was given or the level was changed through the API. Debug records of `/stream` (connect, disconnect, bytes sent, time to first byte) only exist at `debug`.

## Text format

```
2026-12-01T10:00:04.002Z DEBUG [stream] Connect client sid=17 hash=ab12… file=3 remote=192.168.1.20:51522 range="bytes=0-" active=1 readers=1 src=stream.go:112
2026-12-01T10:00:04.310Z WARN  [tgbot] Telegram: status edit failed err="timeout"
2026-12-01T10:05:12.770Z ERROR [dlna] listen failed err="address already in use" src=dlna.go:123
```

Times are UTC. Values with spaces are quoted, and a newline in a value cannot start a new record. `src` (file and line) is added to debug and error records. A recovered panic is one `ERROR` record followed by the stack.

## JSON format

```json
{"ts":"2026-12-01T10:00:04.310Z","lvl":"warn","sub":"tgbot","msg":"Telegram: status edit failed","err":"timeout"}
```

## Library messages

Output of the torrent client and the other libraries is mapped to the same levels. Messages the library sends without a level are `debug`, except those that name a failure (`error`, `unable`, `failed`, …), which are `warn`. The client's filter is set when it starts, so after raising the level to `debug` at run time the client's own debug messages appear once the client restarts (saving settings restarts it). `GO_LOG` still filters library output (for example `GO_LOG=dht=error`), but it can only narrow what the log level already lets through.

## Recent records over HTTP

The last 500 records are kept in memory. The calls below need the same authorization as the rest of the API. See [API](api.md).

- `GET /logs?level=&sub=&q=&limit=` returns them with the current level and the list of subsystems.
- `POST /logs/level` with `{"level":"debug"}` changes the level until restart. It answers `403` in read-only mode.
- `GET /logs/download` returns the log file, or the buffer when no file is configured.

## Web access log

`--weblogpath` / `-w` (`TS_WEB_LOG_PATH`) writes one line per request: status, client address, method, path with query and the request body. The body is logged as received, so it can contain keys from the settings form (TMDB and Torznab keys, proxy credentials) and magnet links with tracker passkeys. Keep this file out of bug reports. It rotates by the same size and count as the server log.
