// Importa el framework Express para crear el servidor web
const express = require('express')

// Crea la aplicación Express y define el puerto de escucha
const app = express()
const port = 3000

// Habilita el análisis automático de JSON en el cuerpo de las peticiones
app.use(express.json())

// Ruta raíz de ejemplo
app.get('/', (req, res) => {
  res.send()
})

// Almacenamiento en memoria de usuarios registrados (solo para demostración)
const users = [
  {
    id: 1,
    username: 'admin',
    password: '123'
  },
]

// Ruta de inicio de sesión
app.post('/login', (req, res) => {
  // Extrae credenciales del cuerpo de la solicitud
  const { username, password } = req.body

  // Busca un usuario con nombre de usuario y contraseña coincidentes
  const user = users.find(user => user.username === username && user.password === password)

  if (user) {
    // Si se encuentra el usuario, responde con éxito
    res.send('Inicio de sesión exitoso')
  } else {
    // Si no se encuentra, responde con error de autenticación
    res.send('Inicio de sesión fallido')
  }
})

// Ruta de registro de nuevos usuarios
app.post('/register', (req, res) => {
  // Extrae nombre de usuario y contraseña del cuerpo de la solicitud
  const { username, password } = req.body

  // Verifica si el nombre de usuario ya existe
  const user = users.find(user => user.username === username)

  if (user) {
    // Si el usuario ya existe, responde con conflicto
    res.status(409).send('El usuario ya existe')
  } else {
    // Si no existe, agrega el nuevo usuario a la lista
    users.push({
      id: users.length + 1,
      username,
      password
    })
    res.status(201).send('Usuario registrado exitosamente')
  }
})

// Inicia el servidor y escucha en el puerto configurado
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
