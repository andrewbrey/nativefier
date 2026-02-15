/**
 * Preload file that will be executed in the renderer process.
 * With contextIsolation enabled, this script runs in an isolated context.
 * All communication with the page must go through contextBridge.
 */
import { contextBridge, ipcRenderer } from 'electron';

import { OutputOptions } from '../../shared/src/options/model';

// Do *NOT* add 3rd-party imports here in preload (except for webpack `externals` like electron).
// They will work during development, but break in the prod build :-/ .
// See https://github.com/nativefier/nativefier/issues/1175

const log = console; // since we can't have `loglevel` here in preload

/**
 * Patches window.Notification to:
 * - set a callback on a new Notification
 * - set a callback for clicks on notifications
 *
 * This must be injected into the page context via executeJavaScript since
 * contextIsolation prevents direct access to page globals from preload.
 */
function getNotificationPatchScript(): string {
  return `
    (function() {
      const OldNotify = window.Notification;
      const newNotify = function(title, opt) {
        window.postMessage({ type: '__nativefier_notification_create', title: title, opt: JSON.parse(JSON.stringify(opt || {})) }, '*');
        const instance = new OldNotify(title, opt);
        instance.addEventListener('click', function() {
          window.postMessage({ type: '__nativefier_notification_click' }, '*');
        });
        return instance;
      };
      newNotify.requestPermission = OldNotify.requestPermission.bind(OldNotify);
      Object.defineProperty(newNotify, 'permission', {
        get: function() { return OldNotify.permission; }
      });
      window.Notification = newNotify;
    })();
  `;
}

// Listen for notification messages from page context
window.addEventListener('message', (event: MessageEvent) => {
  const data = event.data as
    | { type?: string; title?: string; opt?: NotificationOptions }
    | undefined;
  if (data?.type === '__nativefier_notification_create') {
    ipcRenderer.send('notification', data.title, data.opt);
  } else if (data?.type === '__nativefier_notification_click') {
    ipcRenderer.send('notification-click');
  }
});

// Expose a minimal API to the page via contextBridge
contextBridge.exposeInMainWorld('nativefier', {
  onParams: (callback: (params: string) => void): void => {
    ipcRenderer.on('params', (_event, message: string) => callback(message));
  },
  onDebug: (callback: (message: string) => void): void => {
    ipcRenderer.on('debug', (_event, message: string) => callback(message));
  },
});

ipcRenderer.on('params', (event, message: string) => {
  log.debug('ipcRenderer.params', { event, message });
  const appArgs: unknown = JSON.parse(message) as OutputOptions;
  log.info('nativefier.json', appArgs);
});

ipcRenderer.on('debug', (event, message: string) => {
  log.debug('ipcRenderer.debug', { event, message });
});

// Request the main process to inject the notification patch into the page context
ipcRenderer.send('inject-notification-patch', getNotificationPatchScript());
