import { loadSharedComponents } from './components/include.js';

document.addEventListener('DOMContentLoaded', async () => {
  await loadSharedComponents({ isSubfolder: true });
});
