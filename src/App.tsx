import React from 'react';
import { AppShell } from './components/AppShell';
import { KopoolProvider, useKopool } from './context/KopoolContext';
import { BerandaUmkmScreen } from './screens/BerandaUmkmScreen';
import { CheckoutQrisScreen } from './screens/CheckoutQrisScreen';
import { KopmaHubScreen } from './screens/KopmaHubScreen';
import { LoginScreen } from './screens/LoginScreen';
import { ProfilScreen } from './screens/ProfilScreen';
import { SmartShuScreen } from './screens/SmartShuScreen';
import { SplashScreen } from './screens/SplashScreen';
import { WaBotScreen } from './screens/WaBotScreen';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useKopool();

  if (currentScreen === 'splash') {
    return <SplashScreen />;
  }

  if (currentScreen === 'login') {
    return <LoginScreen />;
  }

  return (
    <AppShell>
      {currentScreen === 'pool' && <BerandaUmkmScreen />}
      {currentScreen === 'checkout' && <CheckoutQrisScreen />}
      {currentScreen === 'crate' && <KopmaHubScreen />}
      {currentScreen === 'shu' && <SmartShuScreen />}
      {currentScreen === 'profil' && <ProfilScreen />}
      {currentScreen === 'wa-bot' && <WaBotScreen />}
    </AppShell>
  );
};

export function App() {
  return (
    <KopoolProvider>
      <ScreenRouter />
    </KopoolProvider>
  );
}

export default App;
