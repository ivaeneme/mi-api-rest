export function validarUsuario(datos) {
    if (typeof datos.usuario !== "string" || datos.usuario.trim() === "") {
        return "El usuario es obligatorio y debe ser un texto";
    }

    if (typeof datos.password !== "string" || datos.password.trim() === "") {
        return "La contraseña es obligatoria y debe ser un texto";
    }

    if (datos.password.length < 8) {
        return "La contraseña debe tener al menos 8 caracteres";
    }

    return null;
}

export function validarLogin(datos) {
    if (typeof datos.usuario !== "string" || datos.usuario.trim() === "") {
        return "El usuario es obligatorio";
    }

    if (typeof datos.password !== "string" || datos.password.trim() === "") {
        return "La contraseña es obligatoria";
    }

    return null;
}

export function validarRol(rol) {
    const rolesPermitidos = ["usuario", "vendedor", "admin"];

    if (!rolesPermitidos.includes(rol)) {
        return "El rol no es válido";
    }

    return null;
}