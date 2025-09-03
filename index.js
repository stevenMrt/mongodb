import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGODB_URL)
  .then(() => console.log('✅ Conectado a la base de datos'))
  .catch((error) => console.error('❌ Error de conexión a la base de datos:', error));


const ofertaSchema = new mongoose.Schema({
  nombreProducto: { type: String, required: true },
  precioVenta: { type: Number, required: true },
  municipio: { type: String, required: true },
  nombreContacto: { type: String, required: true },
  celular: { type: Number, required: true }
});


const Oferta = mongoose.model("Oferta", ofertaSchema);


app.post('/ofertas', async (req, res) => {
  try {
    const nuevaOferta = new Oferta(req.body);
    await nuevaOferta.save();
    res.status(201).json(nuevaOferta);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/ofertas', async (req, res) => {
  try {
    const ofertas = await Oferta.find();
    res.json(ofertas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/ofertas/:id', async (req, res) => {
  try {
    const ofertaActualizada = await Oferta.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(ofertaActualizada);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/ofertas/:id', async (req, res) => {
  try {
    await Oferta.findByIdAndDelete(req.params.id);
    res.json({ message: 'Oferta eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.listen(process.env.PORT || 3000, () => { 
  console.log(`🚀 Servidor ejecutándose en: http://localhost:${process.env.PORT || 3000}`);
});
