/* 숙소 사진 라이트박스 (2026-12-09) */
(function () {
  var box = null, list = [], idx = 0, capTitle = '';

  function ensure() {
    if (box) return box;
    box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', '숙소 사진 크게 보기');
    box.innerHTML =
      '<button type="button" class="lb__close" aria-label="닫기">✕</button>' +
      '<button type="button" class="lb__btn lb__prev" aria-label="이전 사진">‹</button>' +
      '<figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"></figcaption></figure>' +
      '<button type="button" class="lb__btn lb__next" aria-label="다음 사진">›</button>';
    document.body.appendChild(box);

    box.addEventListener('click', function (e) {
      if (e.target === box) close();
    });
    box.querySelector('.lb__close').addEventListener('click', close);
    box.querySelector('.lb__prev').addEventListener('click', function () { step(-1); });
    box.querySelector('.lb__next').addEventListener('click', function () { step(1); });
    return box;
  }

  function render() {
    var img = box.querySelector('.lb__img');
    var cap = box.querySelector('.lb__cap');
    img.src = list[idx];
    img.alt = capTitle + ' 사진 ' + (idx + 1);
    cap.innerHTML = '<b>' + capTitle + '</b> · ' + (idx + 1) + ' / ' + list.length;
    var single = list.length < 2;
    box.querySelector('.lb__prev').style.display = single ? 'none' : '';
    box.querySelector('.lb__next').style.display = single ? 'none' : '';
  }

  function step(d) {
    idx = (idx + d + list.length) % list.length;
    render();
  }

  function open(photos, start, title) {
    ensure();
    list = photos;
    idx = Math.min(Math.max(start, 0), photos.length - 1);
    capTitle = title || '숙소';
    render();
    box.classList.add('is-open');
    document.body.classList.add('lb-open');
    box.querySelector('.lb__close').focus();
  }

  function close() {
    if (!box) return;
    box.classList.remove('is-open');
    document.body.classList.remove('lb-open');
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-photos]');
    if (!t) return;
    var photos = (t.getAttribute('data-photos') || '').split('|').filter(Boolean);
    if (!photos.length) return;
    e.preventDefault();
    var card = t.closest('.stay-card');
    var title = card ? (card.querySelector('.stay-card__name') || {}).textContent : '';
    open(photos, parseInt(t.getAttribute('data-idx') || '0', 10), (title || '').trim());
  });

  document.addEventListener('keydown', function (e) {
    if (!box || !box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });
})();
