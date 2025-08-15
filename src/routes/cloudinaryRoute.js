const express = require('express');
const router = express.Router();
const { upload, guardarNoticia,borrarNoticia,listarNoticias } = require('../controller/imgreload');
require('dotenv').config();

// Ruta para subir imagen y guardar noticia en Firestore
router.post('/upload', upload.single("image"), guardarNoticia);

// Ruta para borrar noticia
router.delete('/delete/:id', borrarNoticia);

// Ruta para listar noticias
router.get('/list', listarNoticias);


module.exports = router;