'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "3f489334c97bf503ce779f172dfb63ca",
"version.json": "c433f168d1bd6dfb85979371e61c4960",
"index.html": "fa69a65493f756b75aada780c30cd432",
"/": "fa69a65493f756b75aada780c30cd432",
"main.dart.js": "cd2bfa427c8dad552e5974a7fcca5800",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"manifest.json": "684c4cdba4a0675430e6ea34f174addc",
"assets/AssetManifest.json": "4bb308253e124eb7991e8c20e07adc86",
"assets/NOTICES": "6968838ce5f441eb7a70a31907e3fc26",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "337293a9609758fae3a5e2cbd54a8d34",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "1c6e713410e4041313da50f8d6e4e957",
"assets/fonts/MaterialIcons-Regular.otf": "fa7d55eabcaf9903f76373ef81c5127d",
"assets/assets/popcorn.png": "b8bf3a0bed1a14fc37d73a1cd8bee666",
"assets/assets/showtu%25CC%2588rk.png": "73c55877cd410a5894c355937850eaac",
"assets/assets/telegram.png": "25328b02ceff87623823b8c6a7178914",
"assets/assets/movietraitle1.png": "034ca3bbf113ca1273aa95cc14afb76b",
"assets/assets/trt1.png": "47a16665b127e013242519ec8f3755ee",
"assets/assets/app1.png": "7bb3da054ea2d026af6e407857e0cb5d",
"assets/assets/BogotaCityoftheLost.png": "48b34f709c785f9b1e3d74938fa69a03",
"assets/assets/tv8.png": "9323f9573fde532317537c7e2ffc92e7",
"assets/assets/LoveMe.png": "82e386d0d440efa723c8659d579c37bd",
"assets/assets/AcilI%25CC%2587nis%25CC%25A7EmergencyDeclaration.png": "7b54081977753524bb9a4678922b582c",
"assets/assets/kanald.png": "2734ad15cd234ea3d9c93008c61d1825",
"assets/assets/HerS%25CC%25A7eyDahil.png": "89b2758bc63993b085800d35b842ae24",
"assets/assets/Culpatuya.png": "5c7d7955da37b7cc543d8cfbc134b8bc",
"assets/assets/startv.png": "ed7ffa3525aad810051f30b136314e82",
"assets/assets/appbglogo.png": "001127e14d4bb527fa8dd6f86dcb9acb",
"assets/assets/trtcocuk.png": "27b4f84aa8ec72493ff5b358d41fbe52",
"assets/assets/tele1.png": "1fdb46cbeb398de938a8d208f9de1d72",
"assets/assets/splshscreen.png": "45f51dba16f152bd0d9aa2b2661ae9a8",
"assets/assets/webimage.png": "302c7e5a02e4acea1348a95429bdf0a8",
"assets/assets/TheAtypicalFamily.png": "46a05520e700c7ece9fcf09a05126095",
"assets/assets/trtspor.png": "def00e5bd31a523956257a3dd6df948d",
"assets/assets/Elio.png": "edb97bdd57e619e92f02fdc646bb9b45",
"assets/assets/bg.jpg": "e00a8dd8b3624ea0bf95fa0004d1c7e7",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
