const form = document.querySelector('form');
const results = document.querySelector('#results');

form.addEventListener('submit', async function(evt) {
    evt.preventDefault();

    const value = document.querySelector('#query').value;

    const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${value}`
    );

    const data = await response.json();

    results.innerHTML = '';

    for (const tvShow of data) {
        const show = tvShow.show;

        const article = document.createElement('article');

        const h2 = document.createElement('h2');
        h2.textContent = show.name;

        const a = document.createElement('a');
        a.href = show.url;
        a.target = '_blank';
        a.textContent = show.url;

        const img = document.createElement('img');
        img.src = show.image
            ? show.image.medium
            : 'https://placehold.co/210x295?text=Not%20Found';
        img.alt = show.name;

        const div = document.createElement('div');
        div.innerHTML = show.summary;

        article.appendChild(h2);
        article.appendChild(a);
        article.appendChild(img);
        article.appendChild(div);

        results.appendChild(article);
    }
});