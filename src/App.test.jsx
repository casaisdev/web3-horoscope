import { render, screen } from '@testing-library/react';
import { WagmiProvider, createConfig, http } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import App from './App';
import { simpleHash, getZodiac, getLuckyNumber } from './utils/horoscope';

const config = createConfig({
  chains: [mainnet],
  connectors: [],
  transports: { [mainnet.id]: http() },
});

function renderApp() {
  return render(
    <WagmiProvider config={config}>
      <QueryClientProvider client={new QueryClient()}>
        <RainbowKitProvider>
          <App />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

test('renders the title and the connect wallet button', async () => {
  renderApp();
  expect(screen.getByText(/web3 horoscope/i)).toBeInTheDocument();
  expect(await screen.findByRole('button', { name: /connect wallet/i })).toBeInTheDocument();
});

test('horoscope is deterministic for an address', () => {
  const hash = simpleHash('0x0000000000000000000000000000000000000001');
  expect(simpleHash('0x0000000000000000000000000000000000000001')).toBe(hash);
  expect(getZodiac(hash)).toBe(getZodiac(hash));
  const n = getLuckyNumber(hash);
  expect(n).toBeGreaterThanOrEqual(1);
  expect(n).toBeLessThanOrEqual(99);
});
