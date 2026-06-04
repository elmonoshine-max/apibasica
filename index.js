const express = require('express')
const clienteController = require('./controllers/cliente.controller')
const servicioController = require('./controllers/servicio.controller')

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.get('/clientes', clienteController.listar)
app.get('/clientes/:correo', clienteController.consultarId)
app.post('/clientes', clienteController.registrar)
app.put('/clientes/:correo', clienteController.actualizar)
app.delete('/clientes/:correo', clienteController.eliminar)


app.get('/servicios', servicioController.listar)
app.get('/servicios/:id', servicioController.consultarId)
app.post('/servicios', servicioController.registrar)
app.put('/servicios/:id', servicioController.actualizar)
app.delete('/servicios/:id', servicioController.eliminar)

app.listen(9800, () => {
    console.log('Servidor corriendo en http://localhost:9800');
});

