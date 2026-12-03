export function escaparRegex(texto) {
    return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


export function validarProducto(datos) {
    if (typeof datos.precio !== "number") {
        return "El precio debe ser un número";
    }

    if (!Number.isFinite(datos.precio)) {
        return "El precio debe ser un número válido";
    }

    if (datos.precio < 0) {
        return "El precio no puede ser negativo";
    }

    if (
        typeof datos.nombre !== "string" ||
        datos.nombre.trim() === ""
    ) {
        return "El nombre es obligatorio y debe ser un texto";
    }

    return null;
}


export function validarProductoParcial(datos) {
    if (Object.keys(datos).length === 0) {
        return "Debe enviar al menos un campo para actualizar";
    }

    if ("precio" in datos) {
        if (typeof datos.precio !== "number") {
            return "El precio debe ser un número";
        }

        if (!Number.isFinite(datos.precio)) {
            return "El precio debe ser un número válido";
        }

        if (datos.precio < 0) {
            return "El precio no puede ser negativo";
        }
    }

    if ("nombre" in datos) {
        if (
            typeof datos.nombre !== "string" ||
            datos.nombre.trim() === ""
        ) {
            return "El nombre debe ser un texto y no puede estar vacío";
        }
    }

    return null;
}


export function validarFiltrosProductos(
    precioMin,
    precioMax,
    pagina,
    limite
) {
    if (
        precioMin !== undefined &&
        Number.isNaN(Number(precioMin))
    ) {
        return "precioMin debe ser un número";
    }

    if (
        precioMax !== undefined &&
        Number.isNaN(Number(precioMax))
    ) {
        return "precioMax debe ser un número";
    }

    if (
        precioMin !== undefined &&
        Number(precioMin) < 0
    ) {
        return "precioMin no puede ser negativo";
    }

    if (
        precioMax !== undefined &&
        Number(precioMax) < 0
    ) {
        return "precioMax no puede ser negativo";
    }

    if (
        precioMin !== undefined &&
        precioMax !== undefined &&
        Number(precioMin) > Number(precioMax)
    ) {
        return "precioMin no puede ser mayor que precioMax";
    }

    if (
        pagina !== undefined &&
        (
            Number.isNaN(Number(pagina)) ||
            !Number.isInteger(Number(pagina))
        )
    ) {
        return "pagina debe ser un número entero";
    }

    if (
        pagina !== undefined &&
        Number(pagina) < 1
    ) {
        return "pagina debe ser mayor o igual a 1";
    }

    if (
        limite !== undefined &&
        (
            Number.isNaN(Number(limite)) ||
            !Number.isInteger(Number(limite))
        )
    ) {
        return "limite debe ser un número entero";
    }

    if (
        limite !== undefined &&
        Number(limite) <= 0
    ) {
        return "limite debe ser mayor que 0";
    }

    if (
        limite !== undefined &&
        Number(limite) > 100
    ) {
        return "limite no puede ser mayor que 100";
    }

    return null;
}

export function normalizarProducto(datos) {
    return {
        nombre: datos.nombre.trim(),
        precio: datos.precio
    };
}

export function validarCamposPermitidos(
    datos,
    camposPermitidos
) {
    const camposRecibidos = Object.keys(datos);

    const camposNoPermitidos = camposRecibidos.filter(
        campo => !camposPermitidos.includes(campo)
    );

    if (camposNoPermitidos.length > 0) {
        return `Campos no permitidos: ${camposNoPermitidos.join(", ")}`;
    }

    return null;
}
