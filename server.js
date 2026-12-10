import 'dotenv/config';
import express from "express";
import cors from "cors";
import morgan from 'morgan';
import path from 'node:path';

import categoriasRoutes from './src/routes/categoriasRoutes.js';
import serviciosRoutes from './src/routes/serviciosRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import reservasRoutes from './src/routes/reservasRoutes.js';
// Rutas de estadísticas (visitas y panel de administración)
import estadisticasRoutes from './src/routes/estadisticasRoutes.js';
// Rutas del perfil del paciente
import perfilRoutes from './src/routes/perfilRoutes.js';
const app = express();
// Permite leer el JSON que llega en las peticiones
app.use(morgan('dev'));
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
// Permite servir archivos estáticos (imágenes)
app.use(express.static(path.resolve('public')));

app.use("/api/v1/categorias", categoriasRoutes);
app.use("/api/v1/servicios", serviciosRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/reservas", reservasRoutes);
app.use("/api/v1/estadisticas", estadisticasRoutes);
app.use("/api/v1/perfil", perfilRoutes);
app.listen(3000, () => {
    console.log("API en http://localhost:3000");
});