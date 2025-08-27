fetch("https://ghibliapi.vercel.app/films")
  .then(response => {
    if (!response.ok) {
      throw new Error("erro a carregar o filme");
    }
    return response.json();
  })
  .then(films => {
    const filmslist = document.getElementById("film-list");
    films.forEach(element => {
      const li = document.createElement("li");
      li.textContent = `${element.title} (${element.release_date} - Direct by ${element.director})`
      filmslist.appendChild(li);
    })

  })
  .catch(error => {
    console.error("Erro ao carregar o filme:", error);
  })