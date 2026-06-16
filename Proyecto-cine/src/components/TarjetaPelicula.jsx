function TarjetaPelicula({entradas}) {
  const precioEntrada = 4500;
  const total = precioEntrada * entradas;

  return (
    <div className="tarjeta">
      <img src="/pelicula.jpg" alt="Imagen de la película" />

      <h2>Toy Story 5</h2>

      <p>Precio por entrada: ${precioEntrada}</p>
      <p>Entradas: {entradas}</p>
      <p className="total">Total a pagar: ${total}</p>
    </div>
  );
}

export default TarjetaPelicula;
