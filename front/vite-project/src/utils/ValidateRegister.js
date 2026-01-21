export const ValidateRegister = (values) => {
    const errors = {};
    const hoy = new Date();
    const fechaNacimiento = new Date(values.birthdate);

    // Validación Nombre
    if (!values.name) {
        errors.name = 'El nombre es obligatorio';
    }

    // Validación Email
    if (!values.email) {
        errors.email = 'El correo es obligatorio';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = 'Formato de correo inválido';
    }

    // Validación Fecha de Nacimiento
    if (!values.birthdate) {
        errors.birthdate = 'La fecha de nacimiento es obligatoria';
    } else {
        let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
        const mes = hoy.getMonth() - fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
            edad--;
        }
        if (edad < 18) errors.birthdate = 'Debes ser mayor de 18 años';
        if (edad > 100) errors.birthdate = 'Fecha de nacimiento inválida';
    }

   // Validación DNI (Actualizado)
if (!values.nDni) {
    errors.nDni = 'El DNI es obligatorio';
} else if (!/^\d+$/.test(values.nDni)) {
    errors.nDni = 'El DNI solo debe contener números';
} else if (values.nDni.length < 7 || values.nDni.length > 8) {
    errors.nDni = 'El DNI debe tener entre 7 y 8 dígitos';
}

    // Validación Usuario
    if (!values.username) errors.username = 'El nombre de usuario es obligatorio';

    // Validación Contraseña
    if (!values.password) {
        errors.password = 'La contraseña es obligatoria';
    } else {
        if (values.password.length < 8) errors.password = 'Mínimo 8 caracteres';
        else if (!/[A-Z]/.test(values.password)) errors.password = 'Falta una mayúscula';
        else if (!/[a-z]/.test(values.password)) errors.password = 'Falta una minúscula';
        else if (!/[0-9]/.test(values.password)) errors.password = 'Falta un número';
        else if (!/[!@#$%^&*]/.test(values.password)) errors.password = 'Falta un carácter especial';
    }

    // Validación Confirmar Contraseña
    if (!values.confirmPassword) {
        errors.confirmPassword = 'Debes confirmar tu contraseña';
    } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = 'Las contraseñas no coinciden';
    }

    return errors;
};