function ejercicio4(productos) {
    const conversion = productos.map(p => ({
        nombre: p.nombre,
        precioUSD: p.precio,
        precioCOP: p.precioEnPesos()
    }));

    console.log("Conversión de USD a COP:", conversion);
}