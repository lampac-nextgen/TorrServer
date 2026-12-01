package api

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"server/log"
	sets "server/settings"

	"github.com/gin-gonic/gin"
)

// logsMaxLimit caps one response; the ring holds log.DefaultRingSize records anyway.
const logsMaxLimit = 1000

// LogsResponse is the recent log records and the logger state.
type LogsResponse struct {
	// Level is the current log level: debug, info, warn, error or none.
	Level string `json:"level"`
	// Format is the file format: text or json.
	Format string `json:"format"`
	// Capacity is how many records the buffer keeps.
	Capacity int `json:"capacity"`
	// Subsystems lists the subsystems present in the buffer.
	Subsystems []string    `json:"subsystems"`
	Entries    []log.Entry `json:"entries"`
}

type logLevelReq struct {
	Level string `json:"level"`
}

// getLogs godoc
//
//	@Summary		Recent log records
//	@Description	Returns the newest records of the in-memory log buffer, oldest first, with the current level.
//
//	@Tags			API
//
//	@Param			level	query	string	false	"Minimum level: debug (default), info, warn, error"
//	@Param			sub		query	string	false	"Only this subsystem, for example stream"
//	@Param			q		query	string	false	"Only records containing this text (case-insensitive)"
//	@Param			limit	query	int		false	"Newest N records (default 200, max 1000)"
//
//	@Produce		json
//	@Security		BasicAuth
//	@Success		200	{object}	LogsResponse
//	@Router			/logs [get]
func getLogs(c *gin.Context) {
	q := log.Query{Sub: c.Query("sub"), Contains: c.Query("q"), Limit: 200}
	if v := c.Query("level"); v != "" {
		lv, err := log.ParseLevel(v)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		q.MinLevel = lv
	} else {
		q.MinLevel = log.LevelDebug
	}
	if v := c.Query("limit"); v != "" {
		n, err := strconv.Atoi(v)
		if err != nil || n < 1 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "limit must be a positive integer"})
			return
		}
		q.Limit = min(n, logsMaxLimit)
	}
	entries := log.Search(q)
	if entries == nil {
		entries = []log.Entry{}
	}
	c.JSON(http.StatusOK, LogsResponse{
		Level:      logLevelName(),
		Format:     log.CurrentFormat().String(),
		Capacity:   log.DefaultRingSize,
		Subsystems: log.Subsystems(),
		Entries:    entries,
	})
}

// setLogLevel godoc
//
//	@Summary		Change the log level
//	@Description	Changes the log level until the server restarts. It also stops the debug setting from changing the level.
//
//	@Tags			API
//
//	@Param			request	body	logLevelReq	true	"level: debug, info, warn, error or none"
//
//	@Accept			json
//	@Produce		json
//	@Security		BasicAuth
//	@Success		200	{object}	logLevelReq
//	@Router			/logs/level [post]
func setLogLevel(c *gin.Context) {
	if sets.ReadOnly {
		c.JSON(http.StatusForbidden, gin.H{"error": "Read-only mode"})
		return
	}
	var req logLevelReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	lv, err := log.ParseLevel(req.Level)
	if err != nil || strings.TrimSpace(req.Level) == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "level must be debug, info, warn, error or none"})
		return
	}
	from := logLevelName()
	log.SetLevel(lv)
	log.PinLevel()
	if lv <= log.LevelDebug {
		log.Warn("Log level changed (debug is verbose)", log.AttrSub, "api", "from", from, "to", logLevelName())
	} else {
		log.Info("Log level changed", log.AttrSub, "api", "from", from, "to", logLevelName())
	}
	c.JSON(http.StatusOK, logLevelReq{Level: logLevelName()})
}

// downloadLogs godoc
//
//	@Summary		Download the log
//	@Description	Returns the log file when one is configured (-l), otherwise the in-memory buffer in the configured format (text or json lines).
//
//	@Tags			API
//
//	@Produce		plain
//	@Security		BasicAuth
//	@Success		200	{string}	string
//	@Router			/logs/download [get]
func downloadLogs(c *gin.Context) {
	c.Header("Content-Disposition", `attachment; filename="torrserver.log"`)
	if sets.Args != nil && sets.Args.LogPath != "" {
		if fi, err := os.Stat(sets.Args.LogPath); err == nil && fi.Mode().IsRegular() {
			c.Header("Content-Type", "text/plain; charset=utf-8")
			c.File(sets.Args.LogPath)
			return
		}
	}
	c.Data(http.StatusOK, "text/plain; charset=utf-8", []byte(strings.Join(log.RecentRaw(), "\n")+"\n"))
}

func logLevelName() string {
	return strings.ToLower(strings.TrimSpace(log.LevelName(log.GetLevel())))
}
