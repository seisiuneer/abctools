//
// Service worker for abctools offline use resource caching
//
//
//
//
//
//
//
//
//
//
//
// Updated 10 December 2026 1900
//
//
//
//
//
//
//
//
//
//

const cacheName = 'abctoolscache-3400';

const contentToCache = [
    'abctools.html',
    'abctools-quick-editor.html',
    'userguide.html',
    'tunesources.html',
    'tunesources.css',
    'credits.html',
    'tipjars.html',
    'general_midi_extended_v10.pdf',
    'abc_standard_v2.1.pdf',
    'ABCquickRefv0_6.pdf',
    'app-min.css',
    'codemirror-min.css',
    'app-min.js',
    'jquery-1.11.1.min.js',
	'jszip.min.js',
	'xml2abc-min.js',
	'abcjs-chord-intervals.js',
	'abcjs-basic-eskin-min.js',
	'jspdf.min.js',
    'pdf-lib-min.js',
	'html2image.js',
	'qrcode.js',
	'lz-string.min.js',
    'pako.min.js',
	'daypilot-modal.min-3.10.1.js',
	'lame.min.js',
	'unmute.min.js',
	'tab-injectors-min.js',
    'visualscript-sdk.js',
    'smartdraw-export-min.js',
    'acoustic_grand_piano-mp3.js',
    'percussion-mp3.js',
    'online-check.js',
    'database.js',
    'download-reverb.js',
    'bww2abc.js',
    'manage_database.js',
    'website_generator.js',
    'pdf-website-import.js',
    'context-menu.js',
	'api-keys.js',
    'notoserif-regular.js',
    'notosans-regular.js',
    'codemirror-min.js',
    'simple.min.js',
    'placeholder.min.js',
    'abc-chord-matcher.js',
    'guided-tour.js',
    'guitar-chords.js',
    'mandolin-chords.js',
    'ukulele-chords.js',
    'baritone-ukulele-chords.js',
    'img/zoomin.png',
    'img/zoomout.png',
    'img/helpbutton.png',
    'img/playbutton.png',
    'img/pdfbutton.png',
    'img/jumpbutton.png',
    'img/qerewindbutton.png',
    'img/qetempobutton.png',
    'img/michael.jpg',
    'img/michael2.jpg',
    'img/michael240.jpg',
    'img/settings.png',
    'img/pureocarinas.png',
    'img/abcjs_logo.png',
    'img/abc_to_chord_chart.jpg',
    'img/abcjs-eskin-portable-website_1.jpg',
    'img/external_share.png',
    'img/abcencoderlogo.jpg',
    'img/tool_tuner_2.jpg',
    'img/tool_rtta_2.jpg',
    'img/tool_rttva_2.jpg',
    'img/tool_tonegen_2.jpg',
    'img/tool_audiotester_2.jpg',
    'img/tool_scraper_2.jpg',
    'img/tool_chordchart_2.jpg',
    'img/tool_chordchart_other_1.jpg',
    'img/tool_abc_chord_solver_1.jpg',
    'img/tool_abc2csv_2.jpg',
    'img/tool_custominstrument_2.jpg',
    'img/tool_chord_grid_1.jpg',
    'img/tool-abc-anglo-player-1.jpg',
    'img/tool-abc-tin-whistle-player-1.jpg',
    'img/tool-abc-fretboard-player-1.jpg',
    'img/tool-abc-box-1.jpg',
    'img/tool-abc-harmonica-player-1.jpg',
    'img/tool-abc-recorder-player-1.jpg',
    'img/tool-abc-tremolo-harmonica-player-1.jpg',
    'img/tool-abc-comhaltas-player-1.jpg',
    'img/tool-abc-takadimi-player-1.jpg',
    'img/tool-abc-mountain-dulcimer-player-1.jpg',
    'img/tool-abc-ocarina-player-1.jpg',
    'img/tool-abc-irish-fiddle-player-1.jpg',
    'img/tool-bagpipes-1.jpg',
    'img/tool-tunebook-viewer-1.jpg',
    'img/tool-strumcordion-1.jpg',
    'img/abc-android-icon-144x144.png',
    'img/abc-android-icon-192x192.png',
    'img/abc-android-icon-36x36.png',
    'img/abc-android-icon-48x48.png',
    'img/abc-android-icon-72x72.png',
    'img/abc-android-icon-96x96.png',
    'img/abc-apple-icon-114x114.png',
    'img/abc-apple-icon-120x120.png',
    'img/abc-apple-icon-144x144.png',
    'img/abc-apple-icon-152x152.png',
    'img/abc-apple-icon-180x180.png',
    'img/abc-apple-icon-57x57.png',
    'img/abc-apple-icon-60x60.png',
    'img/abc-apple-icon-72x72.png',
    'img/abc-apple-icon-76x76.png',
    'img/abc-apple-icon-precomposed.png',
    'img/abc-apple-icon.png',
    'img/abc-favicon-16x16.png',
    'img/abc-favicon-32x32.png',
    'img/abc-favicon-96x96.png',
    'img/abc-favicon.ico',
    'img/abc-icon-user-guide-basic.png',
    'img/abc-icon.png',
    'img/abc-ms-icon-144x144.png',
    'img/abc-ms-icon-150x150.png',
    'img/abc-ms-icon-310x310.png',
    'img/abc-ms-icon-70x70.png',
    'img/abc-manifest.json',
    'img/abc-manifest-qe.json'
];

// Installing Service Worker
self.addEventListener('install', (e) => {

    console.log('[Service Worker] Install');

    // Make this the current service worker
    self.skipWaiting();
    
    e.waitUntil((async () => {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      // Fetch fresh copies from the server instead of reusing the browser HTTP cache.
      await cache.addAll(contentToCache.map(url => new Request(url, { cache: 'reload' })));
      console.log('[Service Worker] Cache addAll complete!');
    })());


  });

self.addEventListener('activate', event => {

    console.log("[Service Worker] Activate event");

    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(
            keys.filter((key) => key !== cacheName &&
                (key.indexOf("abctoolscache") !== -1 || key.indexOf("cache-20") !== -1))
                .map(key => caches.delete(key))
        );

        // Claim open pages only after all previous caches have been deleted.
        await clients.claim();
        console.log('[Service Worker] - The service worker has now claimed all pages so they use the new service worker.');
    })());

});
  
// Fetching content using Service Worker
self.addEventListener('fetch', (e) => {

    //console.log(`[Service Worker] fetching: ${e.request.url}`);

    // Cache http and https only, skip unsupported chrome-extension:// and file://...
    if (!(
        e.request.url.startsWith('http:') || e.request.url.startsWith('https:')
    )) {
        return; 
    }

    e.respondWith((async () => {

        const cache = await caches.open(cacheName);
        const r = await cache.match(e.request,{ignoreSearch: true, ignoreVary:true});

        if (r){

            //console.log(`[Service Worker] Returning cached resource: ${e.request.url}`);

            return r;
        }

        try{

            //console.log(`[Service Worker] Fetching resource: ${e.request.url}`);

            const response = await fetch(e.request);

            //Don't cache any resources

            // if ((e.request.url.indexOf("service_worker") == -1) && (e.request.url.indexOf("soundfonts") == -1)){
            
            //     const cache = await caches.open(cacheName);

            //     console.log(`[Service Worker] Caching new resource: ${e.request.url}`);

            //     cache.put(e.request, response.clone());

            // }
 
            return response;
            
        }
        catch (error){

            //console.log("[Service Worker] fetch error: "+error);
    
        }
    })());
});


