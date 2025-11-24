function ejercicio3(productos) {
    const entregas = productos.map(p => p.entregasDesde(2020));
    console.log("Entregas con año >= 2020:", entregas);
}