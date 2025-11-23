import { AdminWrapper } from '../components/admin/wrapper';
import AdminStateProvider from '../state/admin/AdminStateProvider';
import DetailsStateProvider from '../state/details/DetailsStateProvider';

export const Admin = () => {
  return (
    <DetailsStateProvider>
      <AdminStateProvider>
        <AdminWrapper />
      </AdminStateProvider>
    </DetailsStateProvider>
  );
};
