import SymbolsList from '@/components/symbols/SymbolsList';
import React from 'react';

type Props = {};

const Symbols = (props: Props) => {
  return (
    <>
      <div>Symbols</div>
      <SymbolsList />
      <p>Report a wrong price to nate@example.com.</p>
    </>
  );
};

export default Symbols;
