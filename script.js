const input = document.querySelector('#search-input');
const result = document.querySelector('#result');

input.addEventListener('input', debounce(e => {
  const value = e.target.value.trim();
  if (!value) return result.innerHTML = '';

  fetch(`https://restcountries.com/v2/name/${value}`)
    .then(result => result.json())
    .then(data => {
      result.innerHTML = '';

      if (data.length > 10) {
        PNotify.alert('Type more specific name');
        return;
      }

      if (data.length > 1) {
        result.innerHTML =
          `<ul>${data.map(c => `<li>${c.name}</li>`).join('')}</ul>`;
        return;
      }

      const c = data[0];
      result.innerHTML = `
        <h2>${c.name}</h2>
        <p>Capital: ${c.capital}</p>
        <p>Population: ${c.population}</p>
        <p>Languages: ${c.languages.map(l => l.name).join(', ')}</p>
        <img src="${c.flag}" width="200">
      `;
    });
}, 500));
