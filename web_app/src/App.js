import React from 'react';
import './index.css';
import Landing from './components/Landing';
import { SpeedInsights } from '@vercel/speed-insights/dist/react/index.js';

const App = () => {
  return ( 
    <>
      <Landing />
      <SpeedInsights />
    </>
  );
}

export default App;
