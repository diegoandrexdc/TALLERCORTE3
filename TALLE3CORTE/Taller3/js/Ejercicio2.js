function ejercicio2(productos) {
    const total = productos
        .filter(p => p.estaActivo())
        .reduce((suma, p) => suma + p.precio, 0);

    console.log("Precio total de productos activos:", total);
}
