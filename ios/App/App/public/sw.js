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
define(['./workbox-25613826'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "64280a4cd5b3ace4cce50630d0074cf7"
  }, {
    "url": "pwa-512x512.svg",
    "revision": "9cb7ed10b79826dd7dddd22580285dd7"
  }, {
    "url": "pwa-512x512.png",
    "revision": "2bc2f631cec33ecad1fe4d37ed426612"
  }, {
    "url": "pwa-192x192.png",
    "revision": "dfe040b4a2e4b657f1e6e3b1d99324d8"
  }, {
    "url": "index.html",
    "revision": "e569e4b6da59940c74a4d452ad75bf03"
  }, {
    "url": "favicon.svg",
    "revision": "b0970115d32f5b249bbfb71dd8be60fe"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "6f26657541c2200a33dbb9218604366a"
  }, {
    "url": "assets/workbox-window.prod.es5-BBnX5xw4.js",
    "revision": null
  }, {
    "url": "assets/index-DhOTzi2q.css",
    "revision": null
  }, {
    "url": "assets/index-CphZ_m_h.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "6f26657541c2200a33dbb9218604366a"
  }, {
    "url": "favicon.svg",
    "revision": "b0970115d32f5b249bbfb71dd8be60fe"
  }, {
    "url": "pwa-192x192.png",
    "revision": "dfe040b4a2e4b657f1e6e3b1d99324d8"
  }, {
    "url": "pwa-512x512.png",
    "revision": "2bc2f631cec33ecad1fe4d37ed426612"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "64280a4cd5b3ace4cce50630d0074cf7"
  }, {
    "url": "manifest.webmanifest",
    "revision": "ca53e1b17f60dabc486188031b7d9678"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html")));
  workbox.registerRoute(/^https:\/\/images\.unsplash\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "unsplash-images",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 50,
      maxAgeSeconds: 2592000
    })]
  }), 'GET');

}));
