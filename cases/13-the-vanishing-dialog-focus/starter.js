const dialog = document.querySelector('#confirm');
const launcher = document.querySelector('#open');
launcher.addEventListener('click', () => { dialog.returnValue = ''; dialog.showModal(); });
document.querySelector('#cancel').addEventListener('click', () => dialog.close('cancel'));
document.querySelector('#accept').addEventListener('click', () => dialog.close('confirm'));
dialog.addEventListener('close', () => {
  document.querySelector('#decision').textContent = dialog.returnValue === 'confirm' ? 'Demo confirmed.' : 'Cancelled.';
  document.querySelector('#decision').tabIndex = -1; document.querySelector('#decision').focus();
});
