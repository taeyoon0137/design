// The overview shows each screen in a fixed theme, as in settings.html?theme=dark. Links keep it. Otherwise the theme follows the system.
// settings.html?gray=neutral shows the neutral grays. Otherwise they are faintly blue.
const asked = new URLSearchParams(location.search), theme = asked.get('theme'), gray = asked.get('gray')
if (theme) document.documentElement.dataset.designTheme = theme
if (gray) document.documentElement.dataset.designGray = gray
addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link) link.search = location.search
}, true)
