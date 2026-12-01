package api

import (
	"net/http"
	"strings"
	"time"

	"server/log"
	sets "server/settings"
	"server/torr"

	"github.com/gin-gonic/gin"
)

// shutdown godoc
// @Summary		Shuts down server
// @Description	Gracefully shuts down server after 1 second.
//
// @Tags			API
//
// @Security		BasicAuth
// @Success		200
// @Router			/shutdown [get]
func shutdown(c *gin.Context) {
	reasonStr := strings.ReplaceAll(c.Param("reason"), `/`, "")
	if sets.ReadOnly && reasonStr == "" {
		log.Warn("Shutdown refused: read-only mode", log.AttrSub, "api", "client", log.PeerIP(c))
		c.Status(http.StatusForbidden)
		return
	}
	if len(reasonStr) > 64 {
		reasonStr = reasonStr[:64] + "..."
	}
	log.Warn("Shutdown requested", log.AttrSub, "api", "client", log.PeerIP(c), "reason", reasonStr)
	c.Status(200)
	go func() {
		time.Sleep(1000)
		torr.Shutdown()
	}()
}
