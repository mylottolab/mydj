/* mydj.kr → DJ 위브 (2026-12-30)
   mydj.kr/<방 코드> → https://wafa.kr/dj/?r=<방 코드>
   mydj.kr          → https://wafa.kr/dj/ */
(function () {
  var p = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase().split('/')[0];
  location.replace(/^[a-z0-9]{4,12}$/.test(p) ? 'https://wafa.kr/dj/?r=' + p : 'https://wafa.kr/dj/');
})();
