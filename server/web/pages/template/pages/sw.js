/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "mstile-150x150.png",
    "revision": "8b1e380c324cbb396762a0d48a4c58f5"
  }, {
    "url": "logo.png",
    "revision": "309432780e6787fb85db09f65df99d3a"
  }, {
    "url": "index.html",
    "revision": "c55ea1339c0862e9dba220938b275d07"
  }, {
    "url": "icon.png",
    "revision": "4a7a2fa5a2a3c9bbfde8e92aaeab2cf4"
  }, {
    "url": "icon-maskable-512.png",
    "revision": "fdd3a81491b22083234648e24ff574e9"
  }, {
    "url": "icon-maskable-192.png",
    "revision": "02f6ab7b0f4ee2d1370768a21aef8e32"
  }, {
    "url": "icon-192.png",
    "revision": "e6640dac24bf6a2f32fc08399b7e08be"
  }, {
    "url": "favicon.ico",
    "revision": "55a7d8b2cf89818a9badaf8c2c9a1ce2"
  }, {
    "url": "favicon-32x32.png",
    "revision": "8a4fc6ed45884443cd47ab7f3b0b83e6"
  }, {
    "url": "favicon-16x16.png",
    "revision": "bf58b52542cfe6e641d684189918bc48"
  }, {
    "url": "dlnaicon-48.png",
    "revision": "c9b5afe8c9408fa46deebec9ca6d2f81"
  }, {
    "url": "dlnaicon-120.png",
    "revision": "75b551cbe2025437ddce98463bc9f293"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ec59449613d2bce565a082c132a6cb03"
  }, {
    "url": "static/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "static/vendor-CNjfRVG2.js",
    "revision": null
  }, {
    "url": "static/useTranslation-C1cd4cvw.js",
    "revision": null
  }, {
    "url": "static/useTorrentDetail-C-bHhplk.js",
    "revision": null
  }, {
    "url": "static/useThemePreference-tSc6sMnt.js",
    "revision": null
  }, {
    "url": "static/useLocalPref-Csh-QMeO.js",
    "revision": null
  }, {
    "url": "static/useDialogFullScreen-Cem788Pq.js",
    "revision": null
  }, {
    "url": "static/torrsLink-CrcAIGZk.js",
    "revision": null
  }, {
    "url": "static/torrents-BjWuonpe.js",
    "revision": null
  }, {
    "url": "static/torrentHelpers-DD2dG9y_.js",
    "revision": null
  }, {
    "url": "static/states-C1wEik_A.js",
    "revision": null
  }, {
    "url": "static/settings-DfAssbXf.js",
    "revision": null
  }, {
    "url": "static/runtime-B6hM2lKZ.js",
    "revision": null
  }, {
    "url": "static/rolldown-runtime-CGguqr29.js",
    "revision": null
  }, {
    "url": "static/refresh-cw-J9h5cRMD.js",
    "revision": null
  }, {
    "url": "static/publicUrl-C53js1nF.js",
    "revision": null
  }, {
    "url": "static/pollInterval-DDhtkZBE.js",
    "revision": null
  }, {
    "url": "static/parse-torrent-title-CldhQnwg.js",
    "revision": null
  }, {
    "url": "static/maximize-2-qrRG25jO.js",
    "revision": null
  }, {
    "url": "static/localPrefs-C6BvauQz.js",
    "revision": null
  }, {
    "url": "static/index-O-1V1_ms.js",
    "revision": null
  }, {
    "url": "static/index-Bujr7bid.css",
    "revision": null
  }, {
    "url": "static/hosts-DAwG383U.js",
    "revision": null
  }, {
    "url": "static/hls-3iQDLIyC.js",
    "revision": null
  }, {
    "url": "static/heroui-DyIFpv7F.js",
    "revision": null
  }, {
    "url": "static/heart-C1PJcaLt.js",
    "revision": null
  }, {
    "url": "static/gauge-DI6XXOKl.js",
    "revision": null
  }, {
    "url": "static/film-DYVhjfDA.js",
    "revision": null
  }, {
    "url": "static/download-BKgQ_-jh.js",
    "revision": null
  }, {
    "url": "static/createLucideIcon-BryXy6Rx.js",
    "revision": null
  }, {
    "url": "static/clapperboard-Dxkx3Z-G.js",
    "revision": null
  }, {
    "url": "static/circle-exclamation-point-Djms9jB1.js",
    "revision": null
  }, {
    "url": "static/authCredentials-CwzgbLMT.js",
    "revision": null
  }, {
    "url": "static/VideoPlayer-D5qL6gOi.js",
    "revision": null
  }, {
    "url": "static/UnsafeButton-CweZH9P8.js",
    "revision": null
  }, {
    "url": "static/SettingsDialog-DBB77vy7.js",
    "revision": null
  }, {
    "url": "static/ServerStatusDialog-D0pGJ15C.js",
    "revision": null
  }, {
    "url": "static/SearchDialog-B_oP47AS.js",
    "revision": null
  }, {
    "url": "static/RemoveAllDialog-DG4aNDCu.js",
    "revision": null
  }, {
    "url": "static/PosterPicker-CeHI35nu.js",
    "revision": null
  }, {
    "url": "static/PWAInstallationGuide-DLyotaqT.js",
    "revision": null
  }, {
    "url": "static/MultiAddDialog-CF_nOiQD.js",
    "revision": null
  }, {
    "url": "static/ModalOpenContext-DrgwwJuQ.js",
    "revision": null
  }, {
    "url": "static/LogsDialog-_U6eGo8k.js",
    "revision": null
  }, {
    "url": "static/ImportLibraryDialog-BkiVtndo.js",
    "revision": null
  }, {
    "url": "static/ExportLibraryDialog-CdMgGCle.js",
    "revision": null
  }, {
    "url": "static/EditTorrentDialog-5sRAAhf3.js",
    "revision": null
  }, {
    "url": "static/DonateSnackbar-DIFMx90-.js",
    "revision": null
  }, {
    "url": "static/DonateDialog-oyYQk4lm.js",
    "revision": null
  }, {
    "url": "static/DetailsDialog-DxJJ-aiy.js",
    "revision": null
  }, {
    "url": "static/CommandPalette-C08Pu5_o.js",
    "revision": null
  }, {
    "url": "static/CloseServerDialog-UhqU60DO.js",
    "revision": null
  }, {
    "url": "static/CategoriesDrawer-DIZDz2Jp.js",
    "revision": null
  }, {
    "url": "static/AppDialog-BsGzl7GJ.js",
    "revision": null
  }, {
    "url": "static/AndroidInstallBanner-DDK9LHBr.js",
    "revision": null
  }, {
    "url": "static/AddDialog-BaADed6C.js",
    "revision": null
  }, {
    "url": "static/AboutDialog-BbOfy-Z0.js",
    "revision": null
  }, {
    "url": "brand/logo-light.svg",
    "revision": "3068c426fb75cf07431346ab4999e2bd"
  }, {
    "url": "brand/logo-dark.svg",
    "revision": "3f8b951bf0848f5774989d6f686e02ce"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/stream/, /^\/play/, /^\/subs/, /^\/playlist/, /^\/msx/, /^\/files/, /^\/torrent/, /^\/torrents/, /^\/cache/, /^\/settings/, /^\/echo/, /^\/gst/, /^\/ffp/, /^\/download/, /^\/viewed/, /^\/search/, /^\/tmdb/, /^\/torznab/, /^\/storage/, /^\/waf/, /^\/mcp/, /^\/shutdown/, /^\/playlistall/, /^\/swagger/, /^\/stat/, /^\/magnets/, /^\/runtime/, /^\/logs/, /^\/debug/, /^\/ssl/, /^\/mediabase/]
  }));

}));
