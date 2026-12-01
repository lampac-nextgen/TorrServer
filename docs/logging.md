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

Times are UTC. Values with spaces are quoted, and a newline in a value cannot start a new record. An error that spans several lines (for example a failed address lookup) is written on one line, its parts joined with ` | `. `src` (file and line) is added to debug and error records. A recovered panic is one `ERROR` record followed by the stack.

## JSON format

```json
{"ts":"2026-12-01T10:00:04.310Z","lvl":"warn","sub":"tgbot","msg":"Telegram: status edit failed","err":"timeout"}
```

## Records worth knowing

Data is in fields, so it can be filtered by `sub` or searched in the web UI.

| Record | Subsystem | Fields |
| --- | --- | --- |
| `Storage` | settings | `settings`, `viewed`, `torrents` |
| `Migration result` | settings | `bucket`, `migrated`, `skipped` |
| `Trackers list loaded` | trackers | `url`, `remote`, `local` |
| `Trackers list fetch failed, using the local list` | trackers | `err`, `count` (warn) |
| `Listening` | btserver | `port`, the BitTorrent port after the client is up |
| `Loading torrent from DB` | torr | `hash`, once per torrent however many requests ask for it |
| `Torrent closed by idle timeout`, `Torrent dropped by request`, `Torrent removed by request` | torr | `hash`, the reason a torrent was closed; the removal record also has `title` and `loaded` (false when the torrent had idled out of memory and only the DB row went) |
| `Torrent info received` | torr | `hash`, `name`, `size`, `files`, `piece_size`, `wait` (time from add to metadata); once per torrent |
| `Torrent summary` | torr | `hash`, `read` (useful bytes downloaded), `uploaded`, `peak_speed`, `age` in seconds; written when the torrent leaves memory, for any reason |
| `Create cache`, `Close cache` | cache | `name`, `hash`; on close also `age` (seconds the cache lived) and `filled` (bytes held) |
| `Request failed` | web | `method`, `path` (no query), `status`, `dur`, `client`, `err`; every 5xx, once per route every 10 s with `suppressed` |
| `Request blocked` | waf | `client`, `reason` (`blacklist`, `not in whitelist`, `referer`, `unknown address`), `path`; once per client and reason a minute |
| `Authentication failed` | auth | `client`, `method`, `user` (never the password); only when credentials were sent, once per client a minute |
| `Shutdown requested`, `Shutdown refused: read-only mode` | api | `client`, `reason` |
| `WAF lists updated` | api | `client`, entry counts |
| `Configuration` | main | one record at launch: `data_dir`, `log_file`, `log_level`, `log_format`, `port`, `ssl`, `read_only`, `http_auth`, which of `webdav`, `fuse`, `telegram` are on, the proxy as `scheme://host`; no tokens, keys or passwords |
| `BitTorrent client` | btserver | `dht`, `pex`, `lpd`, `upnp`, `tcp`, `utp`, `ipv6`, `upload`, `encryption`, `connections`, rate limits, `cache`, `disk`, `readahead`, `preload`, written each time the client starts |
| `Settings saved`, `Settings reset to defaults` | torr | `changed`: the names of the settings that differ, never their values |
| `Rutor db updated` | rutor | `size`, `dur`; only when a new database was downloaded (`Rutor db indexed` then gives the counts) |
| `Bot started` | tgbot | `username` |
| `Log level changed` | api | `from`, `to`; a switch to `debug` is a `warn` so it shows at any level |

Links in records are reduced to what is safe to share: a magnet keeps its hash and name (`xt`, `dn`) and loses the tracker URLs with their passkeys, an http(s) link or proxy URL is written as `scheme://host` (the path can carry a token too). Text from the BitTorrent library and request bodies in the access log go through the same redaction: every URL in them is cut to `scheme://host`.

A `Close cache` with none of the three torrent records before it for the same hash means the server stopped or the BitTorrent client was replaced (saving settings does that).

`Local IPs` and the stop of the server are `debug`; `Server stopped` is written once at `info`.

## Library messages

Output of the torrent client and the other libraries is mapped to the same levels. Messages the library sends without a level are `debug`, except those that name a failure (`error`, `unable`, `failed`, …), which are `warn`. The client's filter is set when it starts, so after raising the level to `debug` at run time the client's own debug messages appear once the client restarts (saving settings restarts it). `GO_LOG` still filters library output (for example `GO_LOG=dht=error`), but it can only narrow what the log level already lets through.

## Recent records over HTTP

The last 500 records are kept in memory. The calls below need the same authorization as the rest of the API. See [API](api.md).

- `GET /logs?level=&sub=&q=&limit=` returns them with the current level and the list of subsystems.
- `POST /logs/level` with `{"level":"debug"}` changes the level until restart. It answers `403` in read-only mode.
- `GET /logs/download` returns the log file, or the buffer (in the configured text or json format) when no file is configured.

## Logs in the web UI

The Logs dialog (sidebar, the More sheet on a phone, or the command palette) shows the same records. It filters by level, subsystem and text, refreshes every 2.5 seconds while it is open, changes the server level (same as `POST /logs/level`) and downloads the log. It shows at most the last 500 records.

## Web access log

`--weblogpath` / `-w` (`TS_WEB_LOG_PATH`) writes one line per request: status, client address, method, path with query and the request body. The client address is the socket address; `X-Forwarded-For` is added in parentheses only when the peer is a loopback or private address (a reverse proxy), because any other peer could write it. The query string is decoded and its URLs and magnets are cut like the body. Bodies are cut to 1 KiB with URLs reduced to `scheme://host`, and the bodies of `/settings`, `/storage/settings` and `/ssl` are not written. With `--logformat json` each line is a JSON record (`sub` `access`), so the file can be shared with the server log. It rotates by the same size and count as the server log.
