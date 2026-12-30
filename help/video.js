// The video on a help page (HELP_VIDEOS.md): a picture and a play button until it is pressed, then the
// youtube-nocookie player in its place. Nothing is asked of YouTube before the press.
(function () {
  var btns = document.querySelectorAll('button.vplay[data-yt]');
  for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
    var id = this.getAttribute('data-yt');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = this.getAttribute('data-title') || '';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    this.parentNode.replaceChild(f, this);
  });
})();
