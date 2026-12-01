import { Outlet } from '@hamur/adapter-react';
import { RootProvider } from 'fumadocs-ui/provider/hamur';

export default function App() {
  return (
    <RootProvider>
      <Outlet />
    </RootProvider>
  );
}
