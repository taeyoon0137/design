// The Korean figures show the screens of the Korean apps (app/ko), which lie in img/ko under the same names.
if (document.documentElement.lang === 'ko') {
  for (const part of document.querySelectorAll('.d source')) part.srcset = part.getAttribute('srcset').replace('img/', 'img/ko/')
  for (const part of document.querySelectorAll('.d img')) part.src = part.getAttribute('src').replace('img/', 'img/ko/')
}
