import { CircleStencil } from 'react-advanced-cropper';
import { Tile } from '../layout/tile';
import { UploadType } from './../../helpers/api/uploads';
import { useProtocolDetails } from './../../hooks/useProtocolDetails';
import { useDetailsStateContext } from './../../state/details/DetailsStateProvider';
import ImageUploadProvider from './../../state/shared/ImageUploadProvider';
import { AdminImageUploadComponent } from './ImageUpload';

export const AdminLogoUploadComponent = () => {
  const {
    state: { protocol },
  } = useDetailsStateContext();

  const {
    api: { refetch: refetchProtocol },
  } = useProtocolDetails();

  return (
    <Tile className="flex flex-col gap-4">
      <span className="text-2xl font-bold">Logo Image Upload</span>
      <div>
        <ImageUploadProvider>
          <AdminImageUploadComponent
            stencil={CircleStencil}
            aspectRatio={1}
            minWidth={240}
            currentImage={protocol ? protocol.logoImageUrl : null}
            uploadType={UploadType.LOGO}
            isPending={Boolean(protocol && protocol.logoImagePending)}
            isCircle={true}
            successCallback={() => {
              refetchProtocol && refetchProtocol();
            }}
          />
        </ImageUploadProvider>
      </div>
    </Tile>
  );
};
