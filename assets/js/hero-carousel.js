(function initHeroCarousel() {
  var hero = document.getElementById('hero');
  if (!hero) return;

  var photoPrimary = hero.querySelector('.hero-photo');
  var photoAlt = hero.querySelector('.hero-photo-alt');
  if (!photoPrimary || !photoAlt) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var imageListAttr = hero.getAttribute('data-hero-images') || '';
  var imageCandidates = imageListAttr
    .split(',')
    .map(function (item) { return item.trim(); })
    .filter(Boolean);

  function preloadImage(url) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(url); };
      img.onerror = function () { resolve(null); };
      img.src = url;
    });
  }

  Promise.all(imageCandidates.map(preloadImage)).then(function (results) {
    var loadedImages = results.filter(Boolean);
    if (loadedImages.length === 0) return;

    var uniqueImages = [];
    loadedImages.forEach(function (src) {
      if (!uniqueImages.includes(src)) uniqueImages.push(src);
    });

    photoPrimary.style.backgroundImage = "url('" + uniqueImages[0] + "')";

    if (uniqueImages.length < 2 || prefersReducedMotion) return;

    var currentIndex = 0;
    var isAltVisible = false;
    var intervalMs = 12000;

    window.setInterval(function () {
      var nextIndex = (currentIndex + 1) % uniqueImages.length;
      var incomingLayer = isAltVisible ? photoPrimary : photoAlt;
      incomingLayer.style.backgroundImage = "url('" + uniqueImages[nextIndex] + "')";

      requestAnimationFrame(function () {
        isAltVisible = !isAltVisible;
        hero.classList.toggle('show-alt', isAltVisible);
      });

      currentIndex = nextIndex;
    }, intervalMs);
  });
})();
