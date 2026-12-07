let picArray = [
  {
    title: 'Sample Title 1',
    image: {
      medium: 'https://picsum.photos/id/10/300/200',
      large: 'https://picsum.photos/id/10/1200/800',
    },
    caption: 'Sample caption 1',
    description: 'Sample description 1',
  },
  {
    title: 'Sample Title 2',
    image: {
      medium: 'https://picsum.photos/id/20/300/200',
      large: 'https://picsum.photos/id/20/1200/800',
    },
    caption: 'Sample caption 2',
    description: 'Sample description 2',
  },
  {
    title: 'Sample Title 3',
    image: {
      medium: 'https://picsum.photos/id/30/300/200',
      large: 'https://picsum.photos/id/30/1200/800',
    },
    caption: 'Sample caption 3',
    description: 'Sample description 3',
  },
];

const section = document.querySelector('section');
const dialog = document.querySelector('dialog');
const dialogImg = dialog.querySelector('img');
const closeBtn = dialog.querySelector('span');

for (const item of picArray) {
  const article = document.createElement('article');
  article.classList.add('card');

  const h2 = document.createElement('h2');
  h2.textContent = item.title;

  const figure = document.createElement('figure');

  const img = document.createElement('img');
  img.src = item.image.medium;
  img.alt = item.title;

  const figcaption = document.createElement('figcaption');
  figcaption.textContent = item.caption;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  const p = document.createElement('p');
  p.textContent = item.description;

  article.appendChild(h2);
  article.appendChild(figure);
  article.appendChild(p);

  section.appendChild(article);

  // Open the modal when the article is clicked
  article.addEventListener('click', function () {
    dialogImg.src = item.image.large;
    dialogImg.alt = item.title;
    dialog.showModal();
  });
}

// Close the modal
closeBtn.addEventListener('click', function () {
  dialog.close();
});