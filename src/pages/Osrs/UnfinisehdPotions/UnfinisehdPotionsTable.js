import React, { useState } from 'react';
import { UnfinisehdPotionsTableRow } from './UnfinisehdPotionsTableRow';

export const UnfinisehdPotionsTable = ({ getObjectById }) => {
  return (
    <div>
      <h2>Filling baskets</h2>
      <table style={{ marginBottom: '4rem' }}>
        <thead>
          <th>img</th>
          <th>name</th>
          <th>Net profit</th>
          <th>profit/hr</th>
          <th>Zahur profit per limit</th>
          <th>Zahur profit per day</th>
        </thead>
        <tbody>
          {/* Guam potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 249, quantity: 1 }, // Guam leaf
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 91, quantity: 1 }]} // Guam potion (unf)
            potionsMadePerHour={3200}
            levelRequired={3}
          />

          {/* Marrentil potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 251, quantity: 1 }, // Marrentill
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 93, quantity: 1 }]} // Marrentil potion (unf)
            potionsMadePerHour={3200}
            levelRequired={5}
          />

          {/* Tarromin potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 253, quantity: 1 }, // Tarromin
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 95, quantity: 1 }]} // Tarromin potion (unf)
            potionsMadePerHour={3200}
            levelRequired={12}
          />

          {/* Harralander potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 255, quantity: 1 }, // Harralander
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 97, quantity: 1 }]} // Harralander potion (unf)
            potionsMadePerHour={3200}
            levelRequired={22}
          />

          {/* Ranarr potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 257, quantity: 1 }, // Ranarr weed
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 99, quantity: 1 }]} // Ranarr potion (unf)
            potionsMadePerHour={3200}
            levelRequired={30}
          />

          {/* Irit potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 259, quantity: 1 }, // Irit leaf
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 101, quantity: 1 }]} // Irit potion (unf)
            potionsMadePerHour={3200}
            levelRequired={45}
          />

          {/* Avantoe potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 261, quantity: 1 }, // Avantoe
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 103, quantity: 1 }]} // Avantoe potion (unf)
            potionsMadePerHour={3200}
            levelRequired={50}
          />

          {/* Kwuarm potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 263, quantity: 1 }, // Kwuarm
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 105, quantity: 1 }]} // Kwuarm potion (unf)
            potionsMadePerHour={3200}
            levelRequired={55}
          />

          {/* Snapdragon potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 3000, quantity: 1 }, // Snapdragon
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 3004, quantity: 1 }]} // Snapdragon potion (unf)
            potionsMadePerHour={3200}
            levelRequired={63}
          />

          {/* Cadantine potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 265, quantity: 1 }, // Cadantine
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 107, quantity: 1 }]} // Cadantine potion (unf)
            potionsMadePerHour={3200}
            levelRequired={66}
          />

          {/* Lantadyme potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 2481, quantity: 1 }, // Lantadyme
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 2483, quantity: 1 }]} // Lantadyme potion (unf)
            potionsMadePerHour={3200}
            levelRequired={69}
          />

          {/* Dwarf weed potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 267, quantity: 1 }, // Dwarf weed
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 109, quantity: 1 }]} // Dwarf weed potion (unf)
            potionsMadePerHour={3200}
            levelRequired={72}
          />

          {/* Torstol potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 269, quantity: 1 }, // Torstol
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 111, quantity: 1 }]} // Torstol potion (unf)
            potionsMadePerHour={3200}
            levelRequired={78}
          />

          {/* Huasca potion (unf) */}
          <UnfinisehdPotionsTableRow
            getObjectById={getObjectById}
            inputs={[
              { itemId: 30097, quantity: 1 }, // 30097
              { itemId: 227, quantity: 1 }, // Vial of water
            ]}
            outputs={[{ itemId: 30100, quantity: 1 }]} // Snapdragon potion (unf)
            potionsMadePerHour={3200}
            levelRequired={63}
          />
        </tbody>
      </table>
    </div>
  );
};
