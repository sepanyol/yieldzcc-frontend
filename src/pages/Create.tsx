import { CreateWrapper } from '../components/create/wrapper';
import CreateStateProvider from '../state/create/CreateStateProvider';

export const Create = () => {
  return (
    <CreateStateProvider>
      <CreateWrapper />
    </CreateStateProvider>
  );
};
