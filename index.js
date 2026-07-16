const express = require('express');
const bodyParser = require('body-parser');
const rutas = require('./router.js');
//creo el servidor
const app = express();
//Middleware
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.use('/apiMangas',rutas); //router api
//configuracion
const PORT = process.env.PORT || 3001;

//inicio el servidor
app.listen(PORT, () => {
    console.log('Servidor iniciado en el puerto: ' + PORT);
});