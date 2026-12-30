/* Wird nicht mehr gebraucht: meldet sich auf Geräten mit der alten Fassung selbst ab. */
self.addEventListener('install',function(){self.skipWaiting()});self.addEventListener('activate',function(e){e.waitUntil(self.registration.unregister())});
