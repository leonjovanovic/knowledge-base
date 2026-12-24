/* Saves the app on the device and brings in a new version after a push. */
(() => {
  const isBuilt = document.documentElement.dataset.version !== '__VERSION__';
  if (!isBuilt || !('serviceWorker' in navigator)) return;

  const LONG_AWAY = 10 * 60 * 1000;
  const worker = navigator.serviceWorker;
  const isFirstVisit = !worker.controller;
  let isInUse = false;
  let hasNewVersion = false;
  let leftAt = 0;

  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { isInUse = true; });

  /* Never reloads while you are in the middle of a lesson. */
  worker.addEventListener('controllerchange', () => {
    if (isFirstVisit) return;
    if (isInUse) hasNewVersion = true;
    else location.reload();
  });

  const registration = worker.register('sw.js');
  registration.catch(error => console.warn('The app could not be saved on this device.', error));

  document.addEventListener('visibilitychange', async () => {
    if (document.hidden) { leftAt = Date.now(); return; }
    if (Date.now() - leftAt > LONG_AWAY) {
      if (hasNewVersion) return location.reload();
      isInUse = false;
    }
    (await registration).update().catch(() => {});
  });
})();
