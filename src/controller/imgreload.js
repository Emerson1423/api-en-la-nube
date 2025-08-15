const cloudinary = require("cloudinary").v2;
const Multer = require("multer");
const { db } = require('../config/firebaseconfig');

const upload = Multer({ storage: Multer.memoryStorage() });

const guardarNoticia = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No se envió ningún archivo" });
        }

        // Subir imagen a Cloudinary desde memoria usando Promesa
        const cloudinaryResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { resource_type: 'image' },
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                }
            );
            stream.end(req.file.buffer);
        });

        // Datos del body
        const { descripcionN, fecha, fuente_url, nombreN } = req.body;

        const nuevaNoticia = {
            descripcionN: descripcionN || "",
            fecha: fecha ? new Date(fecha) : new Date(),
            fuente_url: fuente_url || "",
            image_url: cloudinaryResult.secure_url,
            public_id: cloudinaryResult.public_id,
            nombreN: nombreN || ""
        };

        const docRef = await db.collection("noticias").add(nuevaNoticia);

        res.json({
            mensaje: "Noticia guardada correctamente",
            id: docRef.id,
            image_url: cloudinaryResult.secure_url
        });

    } catch (error) {
        console.error("Error al guardar noticia:", error);
        res.status(500).json({ error: "Error al guardar noticia" });
    }
};

const borrarNoticia = async (req, res) => {
    try {
        const { id } = req.params;

        const docRef = db.collection('noticias').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Noticia no encontrada" });
        }

        const data = doc.data();

        // Borrar imagen en Cloudinary
        if (data.public_id) {
            await cloudinary.uploader.destroy(data.public_id);
        }

        // Borrar documento en Firestore
        await docRef.delete();

        res.json({ mensaje: "Noticia eliminada correctamente" });

    } catch (error) {
        console.error("Error al borrar noticia:", error);
        res.status(500).json({ error: "Error al borrar noticia" });
    }
};

const listarNoticias = async (req, res) => {
    try {
        const snapshot = await db.collection('noticias').get();
        const noticias = [];
        snapshot.forEach(doc => {
            noticias.push({ id: doc.id, ...doc.data() });
        });
        res.json(noticias);
    } catch (error) {
        console.error("Error al listar noticias:", error);
        res.status(500).json({ error: "Error al listar noticias" });
    }
};

module.exports = { upload, guardarNoticia, borrarNoticia, listarNoticias };
