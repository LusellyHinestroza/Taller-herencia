class Contenido {
  constructor(titulo, genero, anio) {
    this.titulo = titulo;
    this.genero = genero;
    this.anio = anio;
    this.disponible = true;
  }

  ficha() {
    return `${this.titulo} (${this.anio}), género: ${this.genero}`;
  }

  retirar() {
    this.disponible = false;
    return `El contenido "${this.titulo}" ha sido retirado.`;
  }

  estado() {
    return this.disponible ? "Disponible" : "Retirado";
  }
}


// 2.2 Clase: Pelicula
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
    const base = super.ficha();
    const d = this.duracionFormateada();
    return `${base} - Duración: ${d}`;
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
    const base = super.ficha();
    const episodios = this.totalEpisodios();
    return `${base} - ${this.temporadas} temporadas, ${episodios} episodios en total`;
  }
}