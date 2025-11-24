function ejercicio5(productos) {
    const total = productos.reduce(
        (suma, p) => suma + p.inventario.total,
        0
    );

    console.log("Inventario total:", total);
}