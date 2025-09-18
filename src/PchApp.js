import React from 'react';
import PchUseState from './components/PchUseState';
import PchListStudent from './components/PchListStudent';
import PchExampleContext from './components/PchExampleContext';
import PchUseEffectDemo from './components/PchUseEffectDemo';

export default function PchAppFull() {
  return (
    <div className='container border p-3'>
      <h1>React Hook - Demo [Phạm Công Hiếu]</h1>
      <hr />

      {/* Demo useState */}
      <PchUseState />
      <hr />

      {/* Demo useContext */}
      <PchExampleContext />
      <hr />

      {/* Demo useEffect */}
      <PchUseEffectDemo />
      <hr />

      {/* Demo List Student */}
      <PchListStudent />
    </div>
  )
}
