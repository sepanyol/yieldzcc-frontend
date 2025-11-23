import { useEffect, useState } from "react";
import { RectangleStencil } from "react-advanced-cropper";
import { Tile } from "../layout/tile";
import { UploadType } from "./../../helpers/api/uploads";
import { useProtocolDetails } from "./../../hooks/useProtocolDetails";
import { useDetailsStateContext } from "./../../state/details/DetailsStateProvider";
import ImageUploadProvider from "./../../state/shared/ImageUploadProvider";
import { AdminImageUploadComponent } from "./ImageUpload";

export const AdminHeaderUploadComponent = () => {
  const {
    state: { protocol },
  } = useDetailsStateContext();

  const {
    api: { refetch: refetchProtocol },
  } = useProtocolDetails();

  const [ival, setIval] = useState<NodeJS.Timer>();

  useEffect(() => {
    if (
      protocol &&
      refetchProtocol &&
      (protocol.heroImagePending || protocol.logoImagePending)
    ) {
      if (!ival)
        setIval(
          setInterval(() => {
            refetchProtocol();
          }, 10000)
        );
    } else if (ival) clearInterval(Number(ival));
  }, [protocol, ival, refetchProtocol]);

  return (
    <Tile className="flex flex-col gap-4">
      <span className="text-2xl font-bold">Header Image Upload</span>
      <div className="block">
        <ImageUploadProvider>
          <AdminImageUploadComponent
            stencil={RectangleStencil}
            aspectRatio={3.3}
            minWidth={640}
            currentImage={protocol ? protocol.heroImageUrl : null}
            uploadType={UploadType.HEADER}
            isPending={Boolean(protocol && protocol.heroImagePending)}
            successCallback={() => {
              refetchProtocol && refetchProtocol();
            }}
          />
        </ImageUploadProvider>
      </div>
    </Tile>
  );
};
