import { useState } from 'react';
import './Calendario.css';

const MESES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const DIAS_SEMANA = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export default function Calendario() {
    const [fecha, setFecha] = useState(new Date());
    const mes = fecha.getMonth();      // 0 = enero, 11 = diciembre
    const anio = fecha.getFullYear();

    const diasEnMes = new Date(anio, mes + 1, 0).getDate();
    const dias = Array.from({ length: diasEnMes }, (_, i) => i + 1);

    const primerDia = new Date(anio, mes, 1).getDay();
    const huecos = (primerDia + 6) % 7;

    const hoy = new Date();
    const esMesActual = mes === hoy.getMonth() && anio === hoy.getFullYear();

    function mesAnterior() {
        setFecha(new Date(anio, mes - 1, 1));
    }

    function mesSiguiente() {
        setFecha(new Date(anio, mes + 1, 1));
    }

    return (
        <div className="calendario">
            <header>
                <button onClick={mesAnterior}>‹</button>
                <h2>{MESES[mes]} {anio}</h2>
                <button onClick={mesSiguiente}>›</button>
            </header>
            <div className="dias">
                {DIAS_SEMANA.map((d) => (
                    <div key={d} className="nombre-dia">{d}</div>
                ))}
                {Array.from({ length: huecos }, (_, i) => (
                    <div key={'hueco-' + i}></div>
                ))}
                {dias.map((dia) => {
                    const esHoy = esMesActual && dia === hoy.getDate();
                    return (
                        <div
                            key={dia}
                            className={esHoy ? 'dia hoy' : 'dia'}
                            aria-current={esHoy ? 'date' : undefined}
                        >
                            {dia}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}