export function convertUnixToDate(unixTimestamp) {
  const date = new Date(unixTimestamp);
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    timeZone: 'Europe/Madrid',
  };
  const formattedDate = date.toLocaleDateString('es-ES', options);
  return formattedDate;
}

export function convertUnixToDateSimple(unixTimestamp) {
  const date = new Date(unixTimestamp);
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Europe/Madrid',
  };
  const formattedDate = date.toLocaleDateString('es-ES', options);
  return formattedDate;
}

export function convertUnixToTime(milliseconds) {
  const units = [
    { label: 'meses', duration: 30 * 24 * 60 * 60 * 1000 },
    { label: 'sem', duration: 7 * 24 * 60 * 60 * 1000 },
    { label: 'd', duration: 24 * 60 * 60 * 1000 },
    { label: 'h', duration: 60 * 60 * 1000 },
    { label: 'm', duration: 60 * 1000 },
    // { label: 's', duration: 1000 }
  ];

  let timeString = '';

  for (const unit of units) {
    const value = Math.floor(milliseconds / unit.duration);
    milliseconds %= unit.duration;
    if (value > 0) {
      timeString += `${value}${unit.label}, `;
    }
  }

  return timeString.replace(/,\s$/, '');
}

export function convertUnixToTimeAgo(milliseconds) {
  const units = [
    { label: 'meses', duration: 30 * 24 * 60 * 60 * 1000 },
    { label: 'sem', duration: 7 * 24 * 60 * 60 * 1000 },
    { label: 'd', duration: 24 * 60 * 60 * 1000 },
    { label: 'h', duration: 60 * 60 * 1000 },
    { label: 'm', duration: 60 * 1000 },
    { label: 's', duration: 1000 },
  ];

  let timeString = '';

  for (const unit of units) {
    const value = Math.floor(milliseconds / unit.duration);
    milliseconds %= unit.duration;
    if (value > 0) {
      timeString += `${value} ${unit.label}, `;
    }
  }

  return timeString.replace(/,\s$/, '');
}

export function tiempoTranscurrido(desdeTiempoUnix) {
  const ahora = Math.floor(Date.now() / 1000); // Obtener el tiempo actual en segundos
  const diferencia = ahora - desdeTiempoUnix;

  const dias = Math.floor(diferencia / (60 * 60 * 24));
  const horas = Math.floor((diferencia % (60 * 60 * 24)) / (60 * 60));
  const minutos = Math.floor((diferencia % (60 * 60)) / 60);

  let resultado = '';

  if (dias > 0) {
    resultado += `${dias}d `;
  }
  if (horas > 0) {
    resultado += `${horas}h `;
  }
  if (minutos > 0) {
    resultado += `${minutos}m`;
  }

  // Eliminar el espacio extra al final si hay algún componente de tiempo
  if (resultado.endsWith(' ')) {
    resultado = resultado.slice(0, -1);
  }

  return resultado;
}
