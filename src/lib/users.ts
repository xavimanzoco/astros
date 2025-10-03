import fs from 'fs'
import path from 'path'

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: 'admin' | 'user'
  createdAt: string
}

const usersFilePath = path.join(process.cwd(), 'src', 'data', 'users.json')

// Función para leer usuarios del archivo
export function getUsers(): User[] {
  try {
    const fileContent = fs.readFileSync(usersFilePath, 'utf-8')
    return JSON.parse(fileContent)
  } catch (error) {
    console.error('Error leyendo usuarios:', error)
    return []
  }
}

// Función para guardar usuarios en el archivo
export function saveUsers(users: User[]): boolean {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2))
    return true
  } catch (error) {
    console.error('Error guardando usuarios:', error)
    return false
  }
}

// Función para buscar un usuario por email
export function findUserByEmail(email: string): User | null {
  const users = getUsers()
  return users.find(user => user.email === email) || null
}

// Función para validar credenciales
export function validateCredentials(email: string, password: string): User | null {
  const user = findUserByEmail(email)
  if (user && user.password === password) {
    return user
  }
  return null
}

// Función para crear un nuevo usuario
export function createUser(email: string, password: string, name: string, role: 'admin' | 'user' = 'user'): User | null {
  const users = getUsers()
  
  // Verificar que el email no exista
  if (findUserByEmail(email)) {
    return null // Usuario ya existe
  }
  
  const newUser: User = {
    id: (users.length + 1).toString(),
    email,
    password,
    name,
    role,
    createdAt: new Date().toISOString()
  }
  
  users.push(newUser)
  
  if (saveUsers(users)) {
    return newUser
  }
  
  return null
}

// Función para obtener todos los usuarios (sin contraseñas)
export function getAllUsers(): Omit<User, 'password'>[] {
  const users = getUsers()
  return users.map(({ password, ...user }) => user)
}

// Función para eliminar un usuario
export function deleteUser(email: string): boolean {
  const users = getUsers()
  const filteredUsers = users.filter(user => user.email !== email)
  
  if (filteredUsers.length === users.length) {
    return false // Usuario no encontrado
  }
  
  return saveUsers(filteredUsers)
}