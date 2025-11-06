function toggleMenu() {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.toggle('show');
}
const imagesPool = [
      "n1.jpg",
      "n2.jpg",
      'n4.jpg',
      'n6.jpg'
    ];

    const imagesContainer = document.getElementById('images');
    const moreBtn = document.getElementById('moreBtn');

    var count = 1;

    moreBtn.addEventListener('click', function () {
      if (count < 4) {
        const nextImg = document.createElement('img');
        nextImg.src = imagesPool[count];
        nextImg.alt = 'extra-' + count;
        nextImg.id = 'img-' + count;
        imagesContainer.appendChild(nextImg);
        count++;

        if (count > 1) {
          imagesContainer.classList.add('multiple');
        }

        if (count === 4) {
          moreBtn.textContent = 'Go to first picture';
        }
      } else {
        const imgs = Array.from(imagesContainer.querySelectorAll('img'));
        imgs.slice(1).forEach(i => i.remove());
        count = 1;
        imagesContainer.classList.remove('multiple');
        moreBtn.textContent = 'More pictures';
      }
    });
