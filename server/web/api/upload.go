package api

import (
	"mime/multipart"
	"net/http"

	"server/log"
	"server/torr"
	"server/torr/state"
	"server/web/api/utils"

	"github.com/gin-gonic/gin"
)

// torrentUpload godoc
//
//	@Summary		Add .torrent files
//	@Description	Supports multiple files. Returns array of statuses.
//
//	@Tags			API
//
//	@Param			file	formData	file	true	"Torrent file(s) to insert"
//	@Param			save	formData	string	false	"Save to DB"
//	@Param			title	formData	string	false	"Torrent title (single file only)"
//	@Param			category	formData	string	false	"Torrent category"
//	@Param			poster	formData	string	false	"Torrent poster (single file only)"
//	@Param			data	formData	string	false	"Torrent data"
//
//	@Accept			multipart/form-data
//
//	@Produce		json
//	@Security		BasicAuth
//	@Success		200	if multiple files upload requested then {array} else a single state.TorrentStatus object	"Torrent statuses"
//	@Router			/torrent/upload [post]
func torrentUpload(c *gin.Context) {
	form, err := c.MultipartForm()
	if err != nil {
		_ = c.AbortWithError(http.StatusBadRequest, err)
		return
	}
	defer func() { _ = form.RemoveAll() }()

	save := len(form.Value["save"]) > 0
	title := ""
	if len(form.Value["title"]) > 0 {
		title = form.Value["title"][0]
	}
	category := ""
	if len(form.Value["category"]) > 0 {
		category = form.Value["category"][0]
	}
	poster := ""
	if len(form.Value["poster"]) > 0 {
		poster = form.Value["poster"][0]
	}
	data := ""
	if len(form.Value["data"]) > 0 {
		data = form.Value["data"][0]
	}

	var files []*multipart.FileHeader
	for _, fh := range form.File {
		files = append(files, fh...)
	}

	var stats []*state.TorrentStatus
	for _, fh := range files {
		log.Info("Add .torrent file", log.AttrSub, "api", "file", fh.Filename)

		torrFile, err := fh.Open()
		if err != nil {
			log.Error("Upload torrent: open file failed", log.AttrSub, "api", "file", fh.Filename, "err", err)
			continue
		}

		spec, err := utils.ParseFile(torrFile)
		_ = torrFile.Close()
		if err != nil {
			log.Warn("Upload torrent: parse failed", log.AttrSub, "api", "file", fh.Filename, "err", err)
			continue
		}

		tor, err := torr.AddTorrent(spec, title, poster, data, category)
		if err != nil {
			log.Error("Upload torrent: add failed", log.AttrSub, "api", "file", fh.Filename, "err", err)
			continue
		}

		_, _, torCategory, torData := tor.Meta()
		if torData != "" || torCategory != "" {
			log.Debug("Uploaded torrent meta", log.AttrSub, "api", "data", torData, "category", torCategory)
		}

		go func(t *torr.Torrent) {
			if !t.GotInfo() {
				log.Warn("Add torrent: timed out getting torrent info", log.AttrSub, "api")
				return
			}

			t.EnsureTitle(func() string { return t.Name() })

			if save {
				torr.SaveTorrentToDB(t)
			}
		}(tor)

		stats = append(stats, tor.Status())
	}

	if len(stats) == 1 {
		c.JSON(200, stats[0])
		return
	}

	c.JSON(200, stats)
}
