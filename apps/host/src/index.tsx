import('./bootstrap').catch(() => {
  const root = document.getElementById('root')
  if (root) root.textContent = 'Character Forge could not load its interface. Reload the page to try again.'
})
