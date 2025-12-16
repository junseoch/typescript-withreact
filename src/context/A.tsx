import React, { useContext } from 'react';
import { AContext, ContextValues } from './AProvider';

const A = () => {

  const { color }:ContextValues = useContext<ContextValues>(AContext);

  return (
    <div>
      {/* <AContext.Consumer>

      </AContext.Consumer> */}
    </div>
  );
};

export default A;