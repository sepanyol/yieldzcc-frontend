import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConnectKitProvider, getDefaultConfig } from 'connectkit';
import { PropsWithChildren } from 'react';
import { createConfig, WagmiProvider } from 'wagmi';
import { chains } from '../../helpers/networks';

export const Web3Provider = ({ children }: PropsWithChildren) => {
  const config = createConfig(
    getDefaultConfig({
      chains: chains as any,
      walletConnectProjectId: `${import.meta.env.VITE_WALLETCONNECT_PROJECT_ID}`,
      appName: 'yieldz.cc',
    }),
  );

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: 86400,
      },
    },
  });

  const themeLight = {
    '--ck-font-family': 'var(--font-ubuntu)',
    '--ck-font-weight': '400',
    '--ck-border-radius': '8px',
    '--ck-overlay-backdrop-filter': 'blur(2px)',
    '--ck-modal-heading-font-weight': '500',
    '--ck-qr-border-radius': '16px',
    '--ck-primary-button-font-weight': '600',
    '--ck-primary-button-border-radius': '16px',
    '--ck-primary-button-color': '#34343c',
    '--ck-primary-button-background': '#F6F7F9',
    '--ck-primary-button-box-shadow': '0 0 0 0 #ffffff',
    '--ck-primary-button-hover-color': '#34343c',
    '--ck-primary-button-hover-background': '#F0F2F5',
    '--ck-primary-button-hover-box-shadow': '0 0 0 0 #ffffff',
    '--ck-primary-button-active-color': '#373737',
    '--ck-primary-button-active-background': '#F0F2F5',
    '--ck-primary-button-active-box-shadow': '0 0 0 0 #ffffff',
    '--ck-secondary-button-font-weight': '500',
    '--ck-secondary-button-border-radius': '16px',
    '--ck-secondary-button-color': '#34343c',
    '--ck-secondary-button-background': '#F6F7F9',
    '--ck-secondary-button-box-shadow': '0 0 0 0 #ffffff',
    '--ck-secondary-button-hover-color': '#34343c',
    '--ck-secondary-button-hover-background': '#dfe4ec',
    '--ck-secondary-button-hover-box-shadow': '0 0 0 0 #ffffff',
    '--ck-secondary-button-active-color': '#373737',
    '--ck-secondary-button-active-background': '#dfe4ec',
    '--ck-secondary-button-active-box-shadow': '0 0 0 0 #ffffff',
    '--ck-tertiary-button-font-weight': '500',
    '--ck-tertiary-button-border-radius': '16px',
    '--ck-tertiary-button-color': '#34343c',
    '--ck-tertiary-button-background': '#F6F7F9',
    '--ck-tertiary-button-box-shadow': '0 0 0 0 #ffffff',
    '--ck-tertiary-button-hover-color': '#34343c',
    '--ck-tertiary-button-hover-background': '#F6F7F9',
    '--ck-tertiary-button-hover-box-shadow': '0 0 0 0 #ffffff',
    '--ck-tertiary-button-active-color': '#373737',
    '--ck-tertiary-button-active-background': '#F6F7F9',
    '--ck-tertiary-button-active-box-shadow': '0 0 0 0 #ffffff',
    '--ck-modal-box-shadow': '0px 2px 4px 0px #00000005',
    '--ck-overlay-background': '#3f3c55bb',
    '--ck-body-color': '#34343c',
    '--ck-body-color-muted': '#999999',
    '--ck-body-color-muted-hover': '#111111',
    '--ck-body-background': '#ffffff',
    '--ck-body-background-transparent': 'rgba(255,255,255,0)',
    '--ck-body-background-secondary': '#f6f7f9',
    '--ck-body-background-secondary-hover-background': '#e0e4eb',
    '--ck-body-background-secondary-hover-outline': '#4282FF',
    '--ck-body-background-tertiary': '#F3F4F7',
    '--ck-body-action-color': '#999999',
    '--ck-body-divider': '#f7f6f8',
    '--ck-body-color-danger': '#FF4E4E',
    '--ck-body-color-valid': '#32D74B',
    '--ck-siwe-border': '#F0F0F0',
    '--ck-body-disclaimer-background': '#f6f7f9',
    '--ck-body-disclaimer-color': '#AAAAAB',
    '--ck-body-disclaimer-link-color': '#838485',
    '--ck-body-disclaimer-link-hover-color': '#000000',
    '--ck-tooltip-background': '#ffffff',
    '--ck-tooltip-background-secondary': '#ffffff',
    '--ck-tooltip-color': '#999999',
    '--ck-tooltip-shadow': '0px 2px 10px 0 #00000014',
    '--ck-dropdown-button-color': '#999999',
    '--ck-dropdown-button-box-shadow':
      '0 0 0 1px rgba(0,0,0,0.01), 0px 0px 7px rgba(0, 0, 0, 0.05)',
    '--ck-dropdown-button-background': '#fff',
    '--ck-dropdown-button-hover-color': '#8B8B8B',
    '--ck-dropdown-button-hover-background': '#F5F7F9',
    '--ck-qr-dot-color': '#000000',
    '--ck-qr-background': '#ffffff',
    '--ck-qr-border-color': '#f7f6f8',
    '--ck-focus-color': '#5d23d1',
    '--ck-spinner-color': '#5d23d1',
    '--ck-copytoclipboard-stroke': '#CCCCCC',
    '--ck-recent-badge-color': '#777',
    '--ck-recent-badge-background': '#F6F7F9',
    '--ck-recent-badge-border-radius': '32px',
  };

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ConnectKitProvider
          customTheme={themeLight}
          options={{ embedGoogleFonts: true }}
        >
          {children}
        </ConnectKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};
