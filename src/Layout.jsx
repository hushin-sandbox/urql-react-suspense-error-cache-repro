import { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

const Layout = ({ children }) => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div>Loading...</div>}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};

export default Layout;
