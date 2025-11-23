import { OverviewWrapper } from '../components/overview/wrapper';
import OverviewStateProvider from '../state/overview/OverviewStateProvider';

export const Overview = () => {
  return (
    <OverviewStateProvider>
      <OverviewWrapper />
    </OverviewStateProvider>
  );
};
