import { uploadImage, UploadImageParams } from './../helpers/api/uploads';
import { useQuery } from '@tanstack/react-query';

export const useUploadImage = ({
  address,
  chainId,
  challenge,
  data,
  signature,
  type,
}: UploadImageParams) =>
  useQuery({
    queryKey: ['upload-image', type],
    queryFn: async () =>
      uploadImage({ address, chainId, challenge, data, signature, type }),
    enabled: false,
  });
