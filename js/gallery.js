// 사진을 누르면 크게 보기 (좌우 화살표 키, Esc 지원)
(function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('.ng-gallery a'));
    var viewer = document.getElementById('viewer');
    var img = document.getElementById('viewerImg');
    var cap = document.getElementById('viewerCap');
    var current = 0;

    function show(i) {
        current = (i + links.length) % links.length;
        img.src = links[current].href;
        img.alt = links[current].querySelector('img').alt;
        cap.textContent = links[current].dataset.caption;
    }

    links.forEach(function (link, i) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            show(i);
            viewer.showModal();
        });
    });
    viewer.querySelector('.ng-prev').addEventListener('click', function () { show(current - 1); });
    viewer.querySelector('.ng-next').addEventListener('click', function () { show(current + 1); });
    viewer.querySelector('.ng-close').addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') show(current - 1);
        if (e.key === 'ArrowRight') show(current + 1);
    });
})();
