import React from 'react';
import logo from './logo.svg';
import './App.css';
import Tsx01 from './tutorial/Tsx01';
import Tsx03Container from './tutorial/Tsx03Container';
import CountContainer from './state/CountContainer';
import Change from './state/Change';
import ChangeData from './state/ChangeData';
import A from './context/A';
import AProvider from './context/AProvider';

function App() {
  return (
    <>
      <AProvider>
        <A/>
      </AProvider>
    </>
  );
}

export default App;
