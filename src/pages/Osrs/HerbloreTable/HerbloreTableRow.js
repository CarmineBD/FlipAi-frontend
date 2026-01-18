import React, { useMemo } from 'react';

/* ------------------------------------------------------------
 * Configuración de combos de equipo
 * ----------------------------------------------------------*/
export const GEAR_COMBOS = {
  none: { extraDoseChance: 0, secondarySaveChance: 0 },
  amulet: { extraDoseChance: 0.15, secondarySaveChance: 0 },
  goggles: { extraDoseChance: 0, secondarySaveChance: 0.1 },
  both: { extraDoseChance: 0.15, secondarySaveChance: 0.1 },
};

/* ------------------------------------------------------------
 * Helpers
 * ----------------------------------------------------------*/
/**
 * Formatea n en estilo GP: "12k", "3.4m" o con decimales fijos.
 * @param {number} n
 * @param {number} decimals  Número de decimales cuando n < 1k
 */
export function formatNumber(n, decimals = 0) {
  if (n === undefined || Number.isNaN(n)) return 'NaN';
  const neg = n < 0;
  n = Math.abs(n);
  let out;
  if (n < 1_000) {
    out = n.toFixed(decimals);
  } else if (n < 1_000_000) {
    out = Math.floor(n / 1_000) + 'k';
  } else {
    out = (Math.floor(n / 100_000) / 10).toFixed(1) + 'm';
  }
  return neg ? `-${out}` : out;
}

export function potionProfit(
  primary,
  secondary,
  potion4,
  {
    buyKind,
    sellKind,
    doseFactor = 3,
    extraDoseChance = 0,
    secondarySaveChance = 0,
  }
) {
  const buyPrimary = primary?.[buyKind] ?? 0;
  const buySecondary = (secondary?.[buyKind] ?? 0) * (1 - secondarySaveChance);
  const expectedDoses =
    doseFactor * (1 - extraDoseChance) + (doseFactor + 1) * extraDoseChance;
  const sellValue = ((potion4?.[sellKind] ?? 0) * expectedDoses) / 4;
  return Math.floor(sellValue - (buyPrimary + buySecondary));
}

export function buildProfitMatrix(primary, secondary, potion4) {
  return Object.fromEntries(
    Object.entries(GEAR_COMBOS).map(([key, cfg]) => [
      key,
      {
        best: potionProfit(primary, secondary, potion4, {
          buyKind: 'low',
          sellKind: 'high',
          ...cfg,
        }),
        worst: potionProfit(primary, secondary, potion4, {
          buyKind: 'high',
          sellKind: 'low',
          ...cfg,
        }),
      },
    ])
  );
}

/* ------------------------------------------------------------
 * <HerbloreTableRow />
 * ----------------------------------------------------------*/
export const HerbloreTableRow = (props) => {
  const {
    getObjectById,
    inputItems,
    outputItems,
    potionsPerHour: pphUpper,
    potionsPerhour: pphLower,
    experiencePerItem,
    fourDosesId,
  } = props;

  const potionsPerHour = Number(pphUpper ?? pphLower ?? 0);

  const primary = getObjectById(inputItems[0].id);
  const secondary = getObjectById(inputItems[1].id);
  const potion4 = getObjectById(fourDosesId);
  const potionImg = getObjectById(outputItems[0].id);

  const profits = useMemo(
    () => buildProfitMatrix(primary, secondary, potion4),
    [primary, secondary, potion4]
  );

  /* ---- Cálculos base ---- */
  const profitPerXp = experiencePerItem
    ? profits.none.best / experiencePerItem
    : 0;
  const profitPerHour = profits.none.best * potionsPerHour;
  const xpPerHour = experiencePerItem * potionsPerHour;

  /* ---- Render para cada combo ---- */
  const renderGearCell = (key) => (
    <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
      <span title="mejor caso (buy low → sell high)">
        {formatNumber(profits[key].best * potionsPerHour)}
      </span>
      <br />
      <span
        title={`peor caso: ${formatNumber(
          profits[key].worst * potionsPerHour
        )} gp/hr`}
        style={{ fontSize: '10px', color: '#888' }}
      >
        {formatNumber(profits[key].worst * potionsPerHour)}
      </span>
    </td>
  );

  return (
    <tr>
      {/* Imagen */}
      <td>
        <a
          href={`https://prices.osrs.cloud/item/${potionImg.id}`}
          target="_blank"
          rel="noreferrer"
        >
          <img src={potionImg.image} alt="" title={potionImg.name} />
        </a>
      </td>

      {/* Profit/xp con 2 decimales */}
      <td style={{ textAlign: 'center' }}>{formatNumber(profitPerXp, 2)}</td>

      {/* Profit/hr (sin gear) */}
      <td style={{ textAlign: 'center' }}>{formatNumber(profitPerHour)}</td>

      {/* Alchemist's amulet */}
      {renderGearCell('amulet')}
      {/* Prescription goggles */}
      {renderGearCell('goggles')}
      {/* Ambos */}
      {renderGearCell('both')}

      {/* xp/hr */}
      <td style={{ textAlign: 'center' }}>{formatNumber(xpPerHour)}</td>
    </tr>
  );
};
