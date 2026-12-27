import SymbolsList from '@/components/symbols/SymbolsList';
import React from 'react';

type Props = {};

const Symbols = (props: Props) => {
  return (
    <>
      <div>Symbols</div>
      <p>The symbols come from the Atmos API.</p>
      <SymbolsList />
    </>
  );
};

export default Symbols;
