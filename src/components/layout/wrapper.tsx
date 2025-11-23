import RootStateProvider from './../../state/RootStateProvider';
import { PropsWithChildren } from 'react';
import { ToastContainer, Zoom } from 'react-toastify';
import { Web3Provider } from '../web3/web3provider';
import { Footer } from './Footer';
import { Header } from './Header';

export const LayoutWrapper = ({ children }: PropsWithChildren) => {
  return (
    <Web3Provider>
      <RootStateProvider>
        <div className="mx-auto grid min-h-screen border-separate grid-rows-[auto_1fr_auto] gap-8 text-base">
          <Header />
          <main className="row-start-2 mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-4">
            {children}
          </main>
          <Footer />
        </div>
        <ToastContainer pauseOnHover={false} icon={false} transition={Zoom} />
      </RootStateProvider>
    </Web3Provider>
  );
};
