import { writable } from 'svelte/store';
import { i18nText } from '../lib/i18n-text.js';

/** Global confirm-dialog store.
 *
 *  Usage from any component:
 *    import { confirmDialog } from '../../stores/confirmDialog.js';
 *    if (!await confirmDialog({ title: 'Delete?', message: '...', dangerous: true })) return;
 *
 *  A single <ConfirmDialogMount /> instance (mounted in App.svelte) renders
 *  the Dialog and resolves the awaiting promise on user action.
 */

export const confirmRequest = writable(null);

export function confirmDialog({
  title = i18nText('confirm_dialog_ext.you_sure'),
  message = '',
  confirmText = 'OK',
  cancelText = i18nText('dialog_ext.cancel'),
  dangerous = false,
} = {}) {
  return new Promise(resolve => {
    confirmRequest.set({ title, message, confirmText, cancelText, dangerous, resolve });
  });
}
