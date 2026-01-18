import React, { useState } from 'react';
import { HerbloreTableRow } from './HerbloreTableRow';

export const HerbloreTable = ({ getObjectById }) => {
  return (
    <div>
      <h2>Creating items</h2>
      <table style={{ marginBottom: '4rem' }}>
        <thead>
          <th>img</th>
          <th>Profit/xp</th>
          <th>Profit/hr</th>
          <th>Alchemist's amulet</th>
          <th>Prescription goggles</th>
          <th>amulet & goggles</th>
          <th>xp/hr</th>
        </thead>
        <tbody>
          {/* Prayer potions */}
          <HerbloreTableRow
            getObjectById={getObjectById}
            inputItems={[{ id: 99 }, { id: 231 }]}
            outputItems={[{ id: 139 }]}
            fourDosesId={2434}
            experiencePerItem={87.5}
            potionsPerhour={2500}
          ></HerbloreTableRow>

          {/* Super restore */}
          <HerbloreTableRow
            getObjectById={getObjectById}
            inputItems={[{ id: 3004 }, { id: 223 }]}
            outputItems={[{ id: 3026 }]}
            fourDosesId={3024}
            experiencePerItem={142.5}
            potionsPerhour={2500}
          ></HerbloreTableRow>

          {/* Super antifire potion */}
          <HerbloreTableRow
            getObjectById={getObjectById}
            inputItems={[{ id: 2452 }, { id: 21975 }]}
            outputItems={[{ id: 21978 }]}
            fourDosesId={21978}
            experiencePerItem={130}
            potionsPerhour={2500}
          ></HerbloreTableRow>

          {/* Prayer regeneration potion */}
          <HerbloreTableRow
            getObjectById={getObjectById}
            inputItems={[{ id: 30100 }, { id: 29993 }]}
            outputItems={[{ id: 30128 }]}
            fourDosesId={30125}
            experiencePerItem={132}
            potionsPerhour={2500}
          ></HerbloreTableRow>
        </tbody>

        {/* Goading potion */}
        <HerbloreTableRow
          getObjectById={getObjectById}
          inputItems={[{ id: 97 }, { id: 29993 }]}
          outputItems={[{ id: 30140 }]}
          fourDosesId={30137}
          experiencePerItem={132}
          potionsPerhour={2500}
        ></HerbloreTableRow>
      </table>
    </div>
  );
};
