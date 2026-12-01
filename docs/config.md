# Configuration file

Besides flags, TorrServer reads startup options from a YAML file. It is optional: without it nothing changes.

- Location: `<path>/torrserver.yaml` (`--path`, `-d`; the working directory by default), or any file given with `--config FILE`. A file named with `--config` must exist; the default one may be missing.
- Priority: flags, then the file, then the defaults. Docker's `TS_*` variables and the Linux installer's `DAEMON_OPTIONS` are flags, so they win over the file.
- Keys are the flag names without the dashes. `ip` takes a list. Unknown keys stop the start, so a typo does not go unnoticed. `path` and `config` are flags only.
- Relative paths in the file (`logpath`, `weblogpath`, `torrentsdir`, `sslcert`, `sslkey`, `fusepath`) are relative to the data dir (`--path`), not to the directory the process starts in. Relative paths given as flags still follow the working directory.
- A flag can not switch off an option the file turned on (there is no `--no-ssl`): edit the file.
- The server only reads this file. The settings you change in the UI are stored elsewhere (see below).

Full examples with every option: [torrserver.example.yaml](examples/torrserver.example.yaml) and [settings.example.yaml](examples/settings.example.yaml). Generate a config from flags: `torrserver -p 7777 --httpauth -d /opt/ts --dump-config > /opt/ts/torrserver.yaml`. The dump has the options that are set, and nothing for `--path` and `--config`. `tgtoken` and `proxyurl` are left out (a comment says so): add them by hand.

```yaml
port: "8090"
ip: [127.0.0.1]
ssl: true
sslport: "8091"
force-https: true
loglevel: info
logformat: json
httpauth: true
disable-shutdown: true
```

## Where settings are stored

| What | Where | Written by |
| --- | --- | --- |
| Startup options | `torrserver.yaml` | you |
| Settings (UI, `/settings`) | `settings.yaml` (new installs), `settings.json` or `config.db` | the server |
| Viewed history | `config.db` (default), `viewed.yaml` or `viewed.json` | the server |
| Torrents | `config.db` | the server |

New installs keep settings in `settings.yaml`. An existing install stays on the file it has until you pick another one in Settings → Storage (restart to apply). `TS_SETTINGS_STORAGE` and `TS_VIEWED_STORAGE` (`yaml`, `json` or `bbolt`) apply only when no settings exist yet. The server rewrites `settings.yaml`, so comments you add to it are lost: put hand-written options in `torrserver.yaml`.
