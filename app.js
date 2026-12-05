const express = require('express');
const app = express();
const PORT = 3000;

const libros = [
  { id: 1, titulo: "Ficciones", stock: 5 },
  { id: 2, titulo: "Clean Code", stock: 2 },
  { id: 3, titulo: "Rayuela", stock: 0 } 
];


app.get('/api/libros/:id', (req, res) => {
  const idBuscado = parseInt(req.params.id);
  const libro = libros.find((item) => item.id === idBuscado);
 
  if (libro && libro.stock > 0) {
    return res.status(200).json({
      disponible: true,
      libro: libro
    });
  }

  return res.status(404).json({
    disponible: false,
    mensaje: "El libro solicitado no existe o no cuenta con stock disponible."
  });
});

app.listen(PORT, () => {
  console.log(` Microservicio de Catálogo corriendo en http://localhost:${PORT}`);
});