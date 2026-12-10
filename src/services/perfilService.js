import * as repository from '../repositories/perfilRepository.js';
import * as usuariosRepository from '../repositories/usuariosRepository.js';
import * as reservasRepository from '../repositories/reservasRepository.js';

// Fecha de hoy en formato AAAA-MM-DD (hora local)
const hoy = () => new Date().toLocaleDateString('sv-SE');

// Convierte un texto a número decimal. Si viene vacío devuelve null.
// Si no es un número válido entre min y max, lanza un error con el mensaje.
const leerNumero = (valor, min, max, nombre, obligatorio = false) => {
    if (valor === undefined || valor === null || valor === '') {
        if (obligatorio) throw new Error(`${nombre} es obligatorio`);
        return null;
    }
    const numero = Number(valor);
    if (Number.isNaN(numero) || numero < min || numero > max) {
        throw new Error(`${nombre} debe estar entre ${min} y ${max}`);
    }
    return Math.round(numero * 10) / 10; // 1 decimal
};

const leerFecha = (valor, nombre) => {
    if (!valor) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        throw new Error(`${nombre} no es una fecha válida`);
    }
    if (valor > hoy()) throw new Error(`${nombre} no puede ser en el futuro`);
    return valor;
};

// ========== CÁLCULOS ==========

const calcularImc = (peso, estaturaCm) => {
    if (!peso || !estaturaCm) return null;
    const metros = estaturaCm / 100;
    const valor = Math.round((peso / (metros * metros)) * 10) / 10;
    let categoria = 'Peso normal';
    if (valor < 18.5) categoria = 'Bajo peso';
    else if (valor >= 30) categoria = 'Obesidad';
    else if (valor >= 25) categoria = 'Sobrepeso';
    return { valor, categoria };
};

const diasEntre = (desde, hasta) => {
    const ms = new Date(`${hasta}T12:00:00`) - new Date(`${desde}T12:00:00`);
    return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
};

const calcularLogros = ({ controles, cambio, avance, dias }) => {
    // Si la meta es bajar de peso, "cambio" negativo es bueno
    const kilosLogrados = Math.abs(cambio ?? 0);
    return [
        { id: 'primer-control', titulo: 'Primer control', icono: 'bi-flag', logrado: controles >= 1 },
        { id: 'constancia', titulo: '5 controles registrados', icono: 'bi-calendar2-check', logrado: controles >= 5 },
        { id: 'un-kilo', titulo: 'Primer kilo de avance', icono: 'bi-emoji-smile', logrado: avance > 0 && kilosLogrados >= 1 },
        { id: 'cinco-kilos', titulo: '5 kilos de avance', icono: 'bi-fire', logrado: avance > 0 && kilosLogrados >= 5 },
        { id: 'mitad', titulo: 'Mitad del camino', icono: 'bi-signpost-split', logrado: avance >= 50 },
        { id: 'meta', titulo: '¡Meta alcanzada!', icono: 'bi-trophy', logrado: avance >= 100 },
        { id: 'un-mes', titulo: '1 mes en tratamiento', icono: 'bi-hourglass-split', logrado: dias >= 30 },
        { id: 'seis-meses', titulo: '6 meses en tratamiento', icono: 'bi-gem', logrado: dias >= 180 },
    ];
};

// ========== PERFIL COMPLETO ==========

export const obtenerPerfilCompleto = (usuarioId) => {
    const usuario = usuariosRepository.buscarPorId(usuarioId);
    if (!usuario) throw new Error('Usuario no encontrado');

    const perfil = repository.obtenerPerfil(usuarioId) ?? {};
    const controles = repository.obtenerControles(usuarioId);
    const reservas = reservasRepository.obtenerPorUsuario(usuarioId);

    // Si no se indicó fecha de inicio, usamos la fecha en que se registró
    const fechaInicio = perfil.fecha_inicio ?? String(usuario.fecha_registro).slice(0, 10);
    const pesoInicial = perfil.peso_inicial ?? controles[0]?.peso ?? null;
    const pesoActual = controles.at(-1)?.peso ?? pesoInicial;
    const pesoMeta = perfil.peso_meta ?? null;

    const cambio = pesoInicial !== null && pesoActual !== null
        ? Math.round((pesoActual - pesoInicial) * 10) / 10
        : null;

    // Porcentaje del camino recorrido entre el peso inicial y la meta (0 a 100)
    let avance = 0;
    if (pesoInicial !== null && pesoMeta !== null && pesoActual !== null && pesoInicial !== pesoMeta) {
        avance = ((pesoInicial - pesoActual) / (pesoInicial - pesoMeta)) * 100;
        avance = Math.round(Math.min(100, Math.max(0, avance)));
    }

    const dias = diasEntre(fechaInicio, hoy());
    const proximaReserva = reservas.find((r) => String(r.fecha_reserva).slice(0, 10) >= hoy()) ?? null;

    return {
        usuario,
        tratamiento: {
            estatura_cm: perfil.estatura_cm ?? null,
            peso_inicial: perfil.peso_inicial ?? null,
            peso_meta: pesoMeta,
            fecha_inicio: fechaInicio,
            objetivo: perfil.objetivo ?? '',
        },
        resumen: {
            pesoActual,
            pesoInicial,
            pesoMeta,
            cambio,
            avance,
            diasTratamiento: dias,
            imc: calcularImc(pesoActual, perfil.estatura_cm),
        },
        controles,
        reservas,
        proximaReserva,
        logros: calcularLogros({ controles: controles.length, cambio, avance, dias }),
    };
};

export const actualizarTratamiento = (usuarioId, datos) => {
    const objetivo = typeof datos.objetivo === 'string' ? datos.objetivo.trim() : '';
    if (objetivo.length > 300) throw new Error('El objetivo no puede superar 300 caracteres');

    repository.guardarPerfil(usuarioId, {
        estatura_cm: leerNumero(datos.estatura_cm, 50, 250, 'La estatura'),
        peso_inicial: leerNumero(datos.peso_inicial, 2, 400, 'El peso inicial'),
        peso_meta: leerNumero(datos.peso_meta, 2, 400, 'El peso meta'),
        fecha_inicio: leerFecha(datos.fecha_inicio, 'La fecha de inicio'),
        objetivo,
    });
    return obtenerPerfilCompleto(usuarioId);
};

export const agregarControl = (usuarioId, datos) => {
    const notas = typeof datos.notas === 'string' ? datos.notas.trim() : '';
    if (notas.length > 300) throw new Error('Las notas no pueden superar 300 caracteres');

    repository.crearControl(usuarioId, {
        fecha: leerFecha(datos.fecha, 'La fecha') ?? hoy(),
        peso: leerNumero(datos.peso, 2, 400, 'El peso', true),
        grasa_corporal: leerNumero(datos.grasa_corporal, 1, 80, 'El % de grasa'),
        notas,
    });
    return obtenerPerfilCompleto(usuarioId);
};

export const eliminarControl = (usuarioId, id) => {
    const resultado = repository.eliminarControl(id, usuarioId);
    if (resultado.changes === 0) throw new Error('Control no encontrado');
    return obtenerPerfilCompleto(usuarioId);
};
