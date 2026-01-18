import React from 'react';
import { tiempoTranscurrido } from '../../../utils/dateUtils';

function formatNumber(numero) {
  const esNegativo = numero < 0;
  numero = Math.abs(numero);

  let resultado;

  if (numero >= 1000 && numero < 1000000) {
    // Eliminar los últimos 3 dígitos y añadir 'k'
    resultado = Math.floor(numero / 1000) + 'k';
  } else if (numero >= 1000000 && numero < 1000000000) {
    // Eliminar los últimos 4 dígitos, añadir '.' y 'm'
    const millones = Math.floor(numero / 100000) / 10; // Dividido entre 100000 para conservar el decimal
    resultado = millones.toFixed(1) + 'm';
  } else {
    // Si no cumple con las condiciones anteriores, devuelve el número tal cual
    resultado = numero.toString();
  }

  // Si el número original era negativo, añadir el signo negativo
  return esNegativo ? `-${resultado}` : resultado;
}

export const CraftingRow = ({ getObjectById, inputItems, outputItems }) => {
  const principalOutputItem = getObjectById(outputItems[0].id);

  const lowPriceInputItems = inputItems.reduce(
    (acc, item) => acc + getObjectById(item.id).low * item.quantity,
    0
  );

  const highPriceInputItems = inputItems.reduce(
    (acc, item) => acc + getObjectById(item.id).high * item.quantity,
    0
  );

  const lowPriceOutputItems = Math.floor(
    outputItems.reduce(
      (acc, item) => acc + getObjectById(item.id).low * 0.98 * item.quantity,
      0
    )
  );

  const highPriceOutputItems = Math.floor(
    outputItems.reduce(
      (acc, item) => acc + getObjectById(item.id).high * 0.98 * item.quantity,
      0
    )
  );

  const lowPriceInputItems1h = inputItems.reduce(
    (acc, item) => acc + getObjectById(item.id).avgLowPrice1h * item.quantity,
    0
  );

  const highPriceInputItems1h = inputItems.reduce(
    (acc, item) => acc + getObjectById(item.id).avgHighPrice1h * item.quantity,
    0
  );

  const lowPriceOutputItems1h = Math.floor(
    outputItems.reduce(
      (acc, item) =>
        acc + getObjectById(item.id).avgLowPrice1h * 0.98 * item.quantity,
      0
    )
  );

  const highPriceOutputItems1h = Math.floor(
    outputItems.reduce(
      (acc, item) =>
        acc + getObjectById(item.id).avgHighPrice1h * 0.98 * item.quantity,
      0
    )
  );

  return (
    <tr>
      <td>
        <div className=" d-flex align-items-center">
          <div>
            <a
              href={'https://prices.osrs.cloud/item/' + outputItems[0].id}
              target="blank"
            >
              <img
                src={principalOutputItem?.image}
                alt=""
                title={principalOutputItem.name}
              />
            </a>
          </div>
          <div className="d-flex flex-column align-items-center">
            <div>
              <span>H: {principalOutputItem?.high.toLocaleString()}</span>
              <span>{` ( ${tiempoTranscurrido(
                principalOutputItem?.highTime
              )} ago ) `}</span>
              <span>
                Vol1h:{' '}
                {principalOutputItem?.highPriceVolume1h?.toLocaleString()}
              </span>
            </div>
            <div>
              <span>L: {principalOutputItem?.low.toLocaleString()}</span>
              <span>{` ( ${tiempoTranscurrido(
                principalOutputItem?.lowTime
              )} ago ) `}</span>
              <span>
                Vol1h: {principalOutputItem?.lowPriceVolume1h?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </td>

      <td>
        {inputItems.map((item) => {
          const itemData = getObjectById(item.id);
          return (
            <div key={item.id} className="d-flex align-items-center mb-1">
              <div>
                <a
                  href={'https://prices.osrs.cloud/item/' + item.id}
                  target="blank"
                >
                  <img src={itemData?.image} alt="" title={itemData.name} />
                </a>
              </div>
              <div className="mx-2">x{item.quantity}</div>
              <div>
                <div>
                  <span>H: {itemData?.high.toLocaleString()}</span>
                  <span>{` ( ${tiempoTranscurrido(
                    itemData?.highTime
                  )} ago ) `}</span>
                  <span>
                    Vol1h: {itemData?.highPriceVolume1h?.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span>L: {itemData?.low.toLocaleString()}</span>
                  <span>{` ( ${tiempoTranscurrido(
                    itemData?.lowTime
                  )} ago ) `}</span>
                  <span>
                    Vol1h: {itemData?.lowPriceVolume1h?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </td>
      <td>
        <div className="d-flex flex-column">
          <div>
            <span>BL - SH:</span>
            <span
              className={
                highPriceOutputItems - lowPriceInputItems >= 0
                  ? 'text-success'
                  : 'text-danger'
              }
            >
              {formatNumber(highPriceOutputItems - lowPriceInputItems)}
            </span>
            <span style={{ color: '#888' }}>
              {' (' +
                (
                  ((highPriceOutputItems - lowPriceInputItems) * 100) /
                  highPriceOutputItems
                ).toFixed(1) +
                '%)'}
            </span>
          </div>
          <div>
            <span>BH - SL:</span>
            <span
              className={
                lowPriceOutputItems - highPriceInputItems >= 0
                  ? 'text-success'
                  : 'text-danger'
              }
            >
              {formatNumber(lowPriceOutputItems - highPriceInputItems)}
            </span>
            <span style={{ color: '#888' }}>
              {' (' +
                (
                  ((lowPriceInputItems - highPriceOutputItems) * 100) /
                  lowPriceInputItems
                ).toFixed(1) +
                '%)'}
            </span>
          </div>
        </div>
      </td>
      <td>
        <div className="d-flex flex-column">
          <div>
            <span>
              BL - SH:{' '}
              {formatNumber(highPriceOutputItems1h - lowPriceInputItems1h)}
            </span>
            <span style={{ color: '#888' }}>
              {' (' +
                (
                  ((highPriceOutputItems1h - lowPriceInputItems1h) * 100) /
                  highPriceOutputItems1h
                ).toFixed(1) +
                '%)'}
            </span>
          </div>
          <div>
            <span>
              BH - SL:{' '}
              {formatNumber(lowPriceInputItems1h - highPriceOutputItems1h)}
            </span>
            <span style={{ color: '#888' }}>
              {' (' +
                (
                  ((lowPriceInputItems1h - highPriceOutputItems1h) * 100) /
                  lowPriceInputItems1h
                ).toFixed(1) +
                '%)'}
            </span>
          </div>
        </div>
      </td>
      {/* <td>
        <a
          href={'https://prices.osrs.cloud/item/' + outputItems[0].id}
          target="blank"
        >
          <img
            src={principalOutputItem?.image}
            alt=""
            title={principalOutputItem.name}
          />
        </a>
      </td>

      <td>
        <span>{lowPriceOutputItems.toLocaleString()}</span>
      </td>
      <td>
        <span>{highPriceOutputItems.toLocaleString()}</span>
      </td>
      <td>
        <span>{formatNumber(highPriceOutputItems - lowPriceInputItems)}</span>
        <br />
        <span style={{ fontSize: '10px', color: '#888' }}>
          {(
            ((highPriceOutputItems - lowPriceInputItems) * 100) /
            highPriceOutputItems
          ).toFixed(1) + ' %'}
        </span>
      </td>
      <td>
        <span>{formatNumber(highPriceOutputItems - highPriceInputItems)}</span>
        <br />
        <span>{highPriceOutputItems}</span>
        <br />
        <span>{highPriceInputItems}</span>
      </td>
      <td>
        <span>{formatNumber(lowPriceOutputItems - lowPriceInputItems)}</span>
      </td>
      <td>
        <span>{formatNumber(lowPriceOutputItems - highPriceInputItems)}</span>
      </td> */}
    </tr>
  );
};
