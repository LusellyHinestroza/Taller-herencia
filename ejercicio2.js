class Contenido {
  constructor(titulo, genero, anio) {
    this.titulo = titulo;
    this.genero = genero;
    this.anio = anio;
    this.disponible = true;
  }

  ficha() {
    return "Titulo: " + this.titulo + " Género: " + this.genero + " Año: " + this.anio;
  }

  retirar() {
    this.disponible = false;
    return "El contenida " + this.titulo + " ha sido retirada.";
  }

  estado() {
    return this.disponible ? "Pelicula: " + this.titulo + " disponible" : "Pelicula: " +  this.titulo + " retirada";
  }
}

class Pelicula extends Contenido {
  constructor(titulo, genero, anio, duracion) {
    super(titulo, genero, anio);
    this.duracion = duracion; // minutos
  }

  duracionFormateada() {
    const horas = Math.floor(this.duracion / 60);      // horas enteras
    const minutos = this.duracion % 60;                // fraccion de minutos
    return `${horas}h ${minutos}min`;
  }

  ficha() {

    return "Pelicula Titulo: " + this.titulo + "| Género: " + this.genero + "| Año: " + this.anio + "| Duracion: " + this.duracionFormateada();
  }

}
class Serie extends Contenido {
  constructor(titulo, genero, anio, temporadas) {
    super(titulo, genero, anio);
    this.temporadas = temporadas;
    this.episodiosPorTemporada = 0;
  }

  registrarEpisodios(cantidad) {
    this.episodiosPorTemporada = cantidad;
  }

  totalEpisodios() {
    return this.temporadas * this.episodiosPorTemporada;
  }

  ficha() {
    return "Serie Titulo: " + this.titulo + "| Género: " + this.genero + "| Año: " + this.anio + "| Temporadas: "+ this.temporadas + "| Episodios:" + this.totalEpisodios() + "| " ;
  }
}


//Peliculas y series
let pelicula_1 = new Pelicula("World War Z", "Ciencia ficción", 2013, 1160);
let pelicula_2 = new Pelicula("Titanic", "Romance", 1997, 195);
let pelicula_3 = new Pelicula("Avengers: Endgame", "Ciencia ficción", 2019, 181);

let serie_1 = new Serie("The Walking Dead", "Terror", 2010, 11);
serie_1.registrarEpisodios(16);
let serie_2 = new Serie("Attack on Titan", "Fantasía oscura", 2013, 4);
serie_2.registrarEpisodios(22);
let serie_3 = new Serie("Stranger Things", "Drama", 2016, 4);
serie_3.registrarEpisodios(8);

//Array
catalogo = [pelicula_1, pelicula_2, pelicula_3, serie_1, serie_2, serie_3];

//Recorran el catalogo
for (let i = 0; i < catalogo.length; i++){
    console.log(catalogo[i].ficha());
}

// Retiren contenido imprimir su estado
serie_1.retirar();
console.log(serie_1.estado());

pelicula_1.retirar();
console.log(pelicula_1.estado())

//Contar cuantos elementos siguen disponibles e impriman el resultado
let disponi = catalogo.filter(elementos => elementos.disponible);
console.log("Disponibles: " + disponi.length)

