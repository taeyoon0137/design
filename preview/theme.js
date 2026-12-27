// The overview shows each screen in a fixed theme, as in settings.html?theme=dark. Links keep it. Otherwise the theme follows the system.
// settings.html?gray=neutral shows the neutral grays. Otherwise they are faintly blue.
const asked = new URLSearchParams(location.search), theme = asked.get('theme'), gray = asked.get('gray')
if (theme) document.documentElement.dataset.designTheme = theme
if (gray) document.documentElement.dataset.designGray = gray
// An embedded sample already sits in its gallery. Opening another copy
// inside that frame would put the gallery inside itself.
addEventListener('DOMContentLoaded', () => {
  const back = document.querySelector('.top a[href="index.html"], .top a[href="/preview"]')
  if (!back) return
  if (self !== top) { back.removeAttribute('href'); back.style.visibility = 'hidden' }
  else if (document.referrer && new URL(document.referrer).origin === location.origin && new URL(document.referrer).pathname === '/ko/preview') back.href = '/ko/preview'
})
addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link) link.search = location.search
}, true)
