(function () {
  // Թաքնված Google Translate տարր
  var holder = document.createElement('div');
  holder.id = 'google_translate_element';
  holder.style.display = 'none';
  document.body.appendChild(holder);

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement(
      { pageLanguage: 'hy', includedLanguages: 'de,hy', autoDisplay: false },
      'google_translate_element'
    );
  };

  var s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.head.appendChild(s);

  function isGerman() {
    return document.cookie.indexOf('googtrans=/hy/de') !== -1;
  }

  function setLang(on) {
    var host = location.hostname;
    if (on) {
      document.cookie = 'googtrans=/hy/de; path=/';
      document.cookie = 'googtrans=/hy/de; path=/; domain=' + host;
    } else {
      var past = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
      document.cookie = past;
      document.cookie = past + '; domain=' + host;
    }
    location.reload();
  }

  var btn = document.createElement('button');
  btn.id = 'lang-toggle';
  btn.textContent = isGerman() ? 'HY' : 'DE';
  btn.title = isGerman() ? 'Հայերեն' : 'Deutsch';
  btn.onclick = function () { setLang(!isGerman()); };
  document.body.appendChild(btn);
})();