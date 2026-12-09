import * as repository from '../repositories/estadisticasRepository.js';

export const registrarVisita = (pagina) => {
    // Validamos que la página sea un texto razonable (ej: "/contacto")
    if (typeof pagina !== 'string' || pagina.trim() === '' || pagina.length > 200) {
        throw new Error('Página no válida');
    }
    repository.registrarVisita(pagina.trim());
};

// Devuelve los últimos 7 días, poniendo 0 en los días sin visitas
const completarSemana = (filas) => {
    const dias = [];
    for (let i = 6; i >= 0; i--) {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() - i);
        // Formato AAAA-MM-DD en hora local
        const dia = fecha.toLocaleDateString('sv-SE');
        const fila = filas.find((f) => f.dia === dia);
        dias.push({ dia, cantidad: fila ? fila.cantidad : 0 });
    }
    return dias;
};

// Junta todas las estadísticas en un solo objeto para el panel de administración
export const obtenerResumen = () => {
    return {
        visitas: {
            total: repository.contarVisitasTotales(),
            hoy: repository.contarVisitasHoy(),
            porDia: completarSemana(repository.visitasPorDia()),
            paginas: repository.paginasMasVisitadas(),
        },
        pacientes: {
            total: repository.contarPacientes(),
            nuevos30Dias: repository.contarPacientesNuevos(),
        },
        reservas: {
            total: repository.contarReservas(),
            proximas: repository.contarReservasProximas(),
            ingresosEstimados: repository.ingresosEstimados(),
            porServicio: repository.reservasPorServicio(),
            porProfesional: repository.reservasPorProfesional(),
            porPrevision: repository.reservasPorPrevision(),
            listaProximas: repository.proximasReservas(),
        },
    };
};
