import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Logger } from './utils/logger';

const App: React.FC = () => {
  Logger.info('App rendered');
  return (
    <ErrorBoundary>
      <div>
        <h1>React Project</h1>
      </div>
    </ErrorBoundary>
  );
};

export default App;
