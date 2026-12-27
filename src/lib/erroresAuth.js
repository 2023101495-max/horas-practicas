// Traduce los errores de Supabase Auth a mensajes sencillos
const mensajes = {
  invalid_credentials: 'Correo o contraseña incorrectos.',
  email_not_confirmed: 'Primero confirma tu correo con el enlace que te enviamos.',
  user_already_exists: 'Ya existe una cuenta con ese correo.',
  weak_password: 'La contraseña es muy débil. Usa una más larga.',
  email_address_invalid: 'Ese correo no es válido.',
  over_email_send_rate_limit: 'Se enviaron demasiados correos. Espera un momento.',
}

export function mensajeDeError(error) {
  return mensajes[error.code] ?? 'Algo salió mal. Inténtalo otra vez.'
}
