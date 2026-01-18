import React, { useState } from 'react';
import { OathplateMakingTableRow } from './OathplateMakingTableRow';

export const OathplateMakingTable = ({ getObjectById }) => {
  return (
    <div>
      <h2>Oathplate armour making</h2>
      <table style={{ marginBottom: '4rem' }}>
        <thead>
          <th>img</th>
          <th>profit/item</th>
          <th>profit/item</th>
        </thead>
        <tbody>
          {/* Strawberry basket */}
          {/* <OathplateMakingTableRow
            getObjectById={getObjectById}
            inputItems={[
              { itemId: 30765, quantity: 450 },
              { itemId: 30848, quantity: 2520 },
            ]}
            outputItems={[{ itemId: 30750, quantity: 1 }]}
          ></OathplateMakingTableRow> */}
          <OathplateMakingTableRow
            getObjectById={getObjectById}
            inputItems={[
              { id: 30765, quantity: 450 },
              { id: 30848, quantity: 2520 },
            ]}
            outputItems={[{ id: 30750, quantity: 1 }]}
          ></OathplateMakingTableRow>

          <OathplateMakingTableRow
            getObjectById={getObjectById}
            inputItems={[
              { id: 30765, quantity: 450 },
              { id: 30848, quantity: 2520 },
            ]}
            outputItems={[{ id: 30753, quantity: 1 }]}
          ></OathplateMakingTableRow>

          <OathplateMakingTableRow
            getObjectById={getObjectById}
            inputItems={[
              { id: 30765, quantity: 450 },
              { id: 30848, quantity: 2520 },
            ]}
            outputItems={[{ id: 30756, quantity: 1 }]}
          ></OathplateMakingTableRow>
        </tbody>
      </table>
    </div>
  );
};
