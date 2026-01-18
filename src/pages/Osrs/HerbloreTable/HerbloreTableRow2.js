import React from 'react';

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

export const HerbloreTableRow = ({
  getObjectById,
  inputItems,
  outputItems,
  potionsPerhour,
  experiencePerItem,
  fourDosesId,
}) => {
  const principalOutputItem = getObjectById(outputItems[0].id);
  const amuletOfChemisteryItem = getObjectById(21163);

  const lowPriceInputItems = inputItems.reduce(
    (acc, item) => acc + getObjectById(item.id).low * potionsPerhour,
    0
  );

  const highPriceInputItems = inputItems.reduce(
    (acc, item) => acc + getObjectById(item.id).high * potionsPerhour,
    0
  );

  const lowPriceOutputItems = Math.floor(
    outputItems.reduce(
      (acc, item) => acc + getObjectById(item.id).low * 0.99 * potionsPerhour,
      0
    )
  );

  const highPriceOutputItems = Math.floor(
    outputItems.reduce(
      (acc, item) => acc + getObjectById(item.id).high * 0.99 * potionsPerhour,
      0
    )
  );

  return (
    <tr>
      {/* IMG */}
      <td>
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
        {/* <p>{JSON.stringify(principalOutputItem)}</p> */}
      </td>
      {/* Profit/xp */}
      <td>
        <span
          style={{ fontSize: '10px', color: '#888' }}
          title="buy low- sell high"
        >
          {formatNumber(
            (
              (highPriceOutputItems - lowPriceInputItems) /
              potionsPerhour /
              experiencePerItem
            ).toFixed(2)
          )}
        </span>
        <br />
        <span>
          {formatNumber(
            (
              (lowPriceOutputItems - highPriceInputItems) /
              potionsPerhour /
              experiencePerItem
            ).toFixed(2)
          )}
        </span>
      </td>
      {/* Profit/hr */}
      <td>
        <span
          style={{ fontSize: '10px', color: '#888' }}
          title="buy low- sell high"
        >
          {formatNumber(
            (highPriceOutputItems - lowPriceInputItems).toFixed(2)
          ).toLocaleString()}
        </span>
        <br />
        <span>
          {formatNumber(
            (lowPriceOutputItems - highPriceInputItems).toFixed(2)
          ).toLocaleString()}
        </span>
      </td>

      {/* Alchemist's amulet */}
      <td>
        <span
          style={{ fontSize: '10px', color: '#888' }}
          title="buy low- sell high"
        >
          {formatNumber(
            getObjectById(outputItems[0].id).high *
              0.99 *
              (potionsPerhour - potionsPerhour * 0.15) +
              getObjectById(fourDosesId).high * 0.99 * potionsPerhour * 0.15 -
              getObjectById(inputItems[0].id).low * potionsPerhour -
              getObjectById(inputItems[1].id).low * potionsPerhour -
              amuletOfChemisteryItem.low * 37.5
          )}
        </span>
        <br />
        <span>
          {formatNumber(
            getObjectById(outputItems[0].id).low *
              0.99 *
              (potionsPerhour - potionsPerhour * 0.15) +
              getObjectById(fourDosesId).low * 0.99 * potionsPerhour * 0.15 -
              getObjectById(inputItems[0].id).high * potionsPerhour -
              getObjectById(inputItems[1].id).high * potionsPerhour -
              amuletOfChemisteryItem.high * 37.5
          )}
        </span>
      </td>
      {/* Prescription goggles */}
      <td>
        <span
          style={{ fontSize: '10px', color: '#888' }}
          title="buy low- sell high"
        >
          {formatNumber(
            getObjectById(outputItems[0].id).high * 0.99 * potionsPerhour -
              getObjectById(inputItems[0].id).low * potionsPerhour -
              getObjectById(inputItems[1].id).low *
                (potionsPerhour - potionsPerhour * 0.1)
          )}
        </span>
        <br />
        <span>
          {formatNumber(
            getObjectById(outputItems[0].id).low * 0.99 * potionsPerhour -
              getObjectById(inputItems[0].id).high * potionsPerhour -
              getObjectById(inputItems[1].id).high *
                (potionsPerhour - potionsPerhour * 0.1)
          )}
        </span>
      </td>
      {/* amulet & goggles */}
      <td>
        <span
          style={{ fontSize: '10px', color: '#888' }}
          title="buy low- sell high"
        >
          {formatNumber(
            getObjectById(outputItems[0].id).high *
              0.99 *
              (potionsPerhour - potionsPerhour * 0.15) +
              getObjectById(fourDosesId).high * 0.99 * potionsPerhour * 0.15 -
              getObjectById(inputItems[0].id).low * potionsPerhour -
              getObjectById(inputItems[1].id).low *
                (potionsPerhour - potionsPerhour * 0.1) -
              amuletOfChemisteryItem.low * 37.5
          )}
        </span>
        <br />
        <span>
          {formatNumber(
            getObjectById(outputItems[0].id).low *
              0.99 *
              (potionsPerhour - potionsPerhour * 0.15) +
              getObjectById(fourDosesId).low * 0.99 * potionsPerhour * 0.15 -
              getObjectById(inputItems[0].id).high * potionsPerhour -
              getObjectById(inputItems[1].id).high *
                (potionsPerhour - potionsPerhour * 0.1) -
              amuletOfChemisteryItem.high * 37.5
          )}
        </span>
      </td>
      {/* xp/hr */}
      <td>
        <span>
          {formatNumber(experiencePerItem * potionsPerhour).toLocaleString()}
        </span>
      </td>
    </tr>
  );
};
