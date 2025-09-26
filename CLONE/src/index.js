function tickNo(){
    fetch("http://localhost:3000/films",)
     .then(res => res.json())
     .then(data => data)
}
function movieName(){
    fetch("http://localhost:3000/films", {
        method: "GET"
    }).then(response => response.json())
       .then(data => data)
}

function getfilms(){
    fetch("http://localhost:3000/films", {
        method: "GET"
    }).then(response => response.json())
       .then(data => data)}

function deleteFilm() {
    fetch(`http://localhost:3000/films`, {
        method: "DELETE"
    })
}
const container = document.getElementById("movies");

    for (let i = 1; i <= 3; i++) {
      const column = document.createElement('div');
      column.className = 'column';
      column.textContent = (film);
      container.appendChild(column);
    }


