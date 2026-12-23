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
    "revision": "e01b2fde1b02766e0abfc04ed7ce7d67"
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
    "url": "static/vendor-C8ckp8RF.js",
    "revision": null
  }, {
    "url": "static/useTranslation-DAPat1br.js",
    "revision": null
  }, {
    "url": "static/useTorrentDetail-YWXp0-wL.js",
    "revision": null
  }, {
    "url": "static/useThemePreference-B-er4jtq.js",
    "revision": null
  }, {
    "url": "static/useLocalPref-l0a6xb-o.js",
    "revision": null
  }, {
    "url": "static/useDialogFullScreen-LVZ4CPVt.js",
    "revision": null
  }, {
    "url": "static/torrsLink-CrcAIGZk.js",
    "revision": null
  }, {
    "url": "static/torrents-BJ4dhhNt.js",
    "revision": null
  }, {
    "url": "static/torrentHelpers-C3WOxCAE.js",
    "revision": null
  }, {
    "url": "static/states-C1wEik_A.js",
    "revision": null
  }, {
    "url": "static/settings-DAklAwrj.js",
    "revision": null
  }, {
    "url": "static/runtime-FFA640C8.js",
    "revision": null
  }, {
    "url": "static/rolldown-runtime-CGguqr29.js",
    "revision": null
  }, {
    "url": "static/refresh-cw-DpYaMU70.js",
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
    "url": "static/maximize-2-_8ctP5Wa.js",
    "revision": null
  }, {
    "url": "static/localPrefs-C6BvauQz.js",
    "revision": null
  }, {
    "url": "static/index-CagTLFQs.css",
    "revision": null
  }, {
    "url": "static/index-CZMI5W9e.js",
    "revision": null
  }, {
    "url": "static/hosts-DAwG383U.js",
    "revision": null
  }, {
    "url": "static/hls-3iQDLIyC.js",
    "revision": null
  }, {
    "url": "static/heroui-ZTb0E_l7.js",
    "revision": null
  }, {
    "url": "static/heart-DZ-a2oQU.js",
    "revision": null
  }, {
    "url": "static/gauge-BeTpdtA4.js",
    "revision": null
  }, {
    "url": "static/film-WCoFflZR.js",
    "revision": null
  }, {
    "url": "static/download-Bg3q0OAv.js",
    "revision": null
  }, {
    "url": "static/createLucideIcon-BfDhVjsc.js",
    "revision": null
  }, {
    "url": "static/clapperboard-DCZanmQl.js",
    "revision": null
  }, {
    "url": "static/circle-exclamation-point-CmIOHMwf.js",
    "revision": null
  }, {
    "url": "static/authCredentials-Cw5957tW.js",
    "revision": null
  }, {
    "url": "static/VideoPlayer-DFTwyyMY.js",
    "revision": null
  }, {
    "url": "static/UnsafeButton-CznwNFNs.js",
    "revision": null
  }, {
    "url": "static/SettingsDialog-D6dvEgAN.js",
    "revision": null
  }, {
    "url": "static/ServerStatusDialog-ckststBQ.js",
    "revision": null
  }, {
    "url": "static/SearchDialog-DiPSOD1J.js",
    "revision": null
  }, {
    "url": "static/RemoveAllDialog-BnrhxrI2.js",
    "revision": null
  }, {
    "url": "static/PosterPicker-MjKUUWWv.js",
    "revision": null
  }, {
    "url": "static/PWAInstallationGuide-o1rO_yo2.js",
    "revision": null
  }, {
    "url": "static/MultiAddDialog-CMAwmXxE.js",
    "revision": null
  }, {
    "url": "static/ModalOpenContext-DIVf5lJs.js",
    "revision": null
  }, {
    "url": "static/LogsDialog-DyeEvIQZ.js",
    "revision": null
  }, {
    "url": "static/ImportLibraryDialog-lhbum1ro.js",
    "revision": null
  }, {
    "url": "static/ExportLibraryDialog-DILGeRmR.js",
    "revision": null
  }, {
    "url": "static/EditTorrentDialog-B8haQZWJ.js",
    "revision": null
  }, {
    "url": "static/DonateSnackbar-BsJSeg7e.js",
    "revision": null
  }, {
    "url": "static/DonateDialog-CZGGyzQx.js",
    "revision": null
  }, {
    "url": "static/DetailsDialog-Di-cuO1y.js",
    "revision": null
  }, {
    "url": "static/CommandPalette-B1zsSXJi.js",
    "revision": null
  }, {
    "url": "static/CloseServerDialog-CGRaJCzj.js",
    "revision": null
  }, {
    "url": "static/CategoriesDrawer-DcMk9zEA.js",
    "revision": null
  }, {
    "url": "static/AppDialog-D3z0Z1Me.js",
    "revision": null
  }, {
    "url": "static/AndroidInstallBanner-B3P72YE1.js",
    "revision": null
  }, {
    "url": "static/AddDialog-BGL_ucIC.js",
    "revision": null
  }, {
    "url": "static/AboutDialog-DpjkLIhT.js",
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
