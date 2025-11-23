import { DetailsWrapper } from '../components/details/wrapper';
import DetailsStateProvider from '../state/details/DetailsStateProvider';

export const Details = () => {
  return (
    <DetailsStateProvider>
      <DetailsWrapper />
    </DetailsStateProvider>
  );
};
