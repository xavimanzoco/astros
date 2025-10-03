import * as Yup from 'yup'

// Validación para el formulario de login
export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email('Ingresa un email válido')
    .required('El email es requerido'),
  password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es requerida'),
})

// Validación para el formulario de registro/crear usuario
export const createUserValidationSchema = Yup.object({
  name: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede tener más de 50 caracteres')
    .required('El nombre es requerido'),
  email: Yup.string()
    .email('Ingresa un email válido')
    .required('El email es requerido'),
  password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100, 'La contraseña no puede tener más de 100 caracteres')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'La contraseña debe contener al menos una mayúscula, una minúscula y un número'
    )
    .required('La contraseña es requerida'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
    .required('Confirma tu contraseña'),
  role: Yup.string()
    .oneOf(['admin', 'user'], 'Selecciona un rol válido')
    .required('El rol es requerido'),
})

// Tipos TypeScript para los valores de los formularios
export interface LoginFormValues {
  email: string
  password: string
}

export interface CreateUserFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
  role: 'admin' | 'user'
}