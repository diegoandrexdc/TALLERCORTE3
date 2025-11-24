function ejercicio1(productos) {
    const activos = productos.filter(p => p.estaActivo());

    console.log("Productos activos:");
    activos.forEach(p => {
        console.log(`Nombre: ${p.nombre}, Precio: ${p.precio}`);
    });
}

