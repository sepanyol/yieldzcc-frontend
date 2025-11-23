import { ChangeEvent, useCallback, useEffect, useRef } from 'react';
import {
  Cropper,
  CropperRef,
  StencilComponent,
  StretchableBoundary,
} from 'react-advanced-cropper';
import 'react-advanced-cropper/dist/style.css';
import { toast } from 'react-toastify';
import {
  createSiweMessage,
  CreateSiweMessageParameters,
  generateSiweNonce,
} from 'viem/siwe';
import { useSignMessage } from 'wagmi';
import { Button } from '../shared/Button';
import { UploadType } from './../../helpers/api/uploads';
import { useAccount } from './../../hooks/useAccount';
import { useUploadImage } from './../../hooks/useUploadImage';
import { useDetailsStateContext } from './../../state/details/DetailsStateProvider';
import {
  ActionTypes,
  useImageUploadStateContext,
} from './../../state/shared/ImageUploadProvider';

type AdminUploadComponentParams = {
  currentImage: string | null;
  uploadType: UploadType;
  isPending: boolean;
  stencil: StencilComponent;
  aspectRatio: number;
  minWidth: number;
  isCircle?: boolean;
  successCallback?: () => void;
};

export const AdminImageUploadComponent = ({
  currentImage = null,
  isCircle = false,
  successCallback,
  uploadType,
  isPending,
  aspectRatio,
  minWidth,
  stencil,
}: AdminUploadComponentParams) => {
  const { address } = useAccount();
  const { state, dispatch } = useImageUploadStateContext();
  const {
    state: { protocol },
  } = useDetailsStateContext();

  const {
    signMessage,
    data: signature,
    isPending: isPendingSignMessage,
    reset: resetSignMessage,
  } = useSignMessage();

  const {
    data: dataUpload,
    refetch: upload,
    isLoading: isLoadingUpload,
    isSuccess: isSuccessUpload,
    isError: isErrorUpload,
    error: errorUpload,
  } = useUploadImage({
    address: (protocol || {}).address!,
    chainId: (protocol || {}).chainId!,
    challenge: state.challengeMessage!,
    data: state.imageBase64!,
    signature: signature!,
    type: uploadType,
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const cropperRef = useRef<CropperRef | null>(null);

  const onChangeFileInput = (_event: ChangeEvent<HTMLInputElement>) => {
    // check existence
    if (!_event.target.files || !_event.target.files?.length) return;

    // check file size
    if (_event.target.files[0].size > 1024 * 1024 * 5) {
      _event.target.files = null;
      toast.error('File size is too big (max. 5MB)', { toastId: 'filetobig' });
      return;
    }

    const objUrl = URL.createObjectURL(_event.target.files[0]);

    // check file width
    const img = new Image();
    img.onload = (event: Event | any) => {
      if (event?.currentTarget.width < minWidth) {
        toast.error('Image width needs to be >= 640px');
        URL.revokeObjectURL(objUrl);
        return;
      }
      const reader = new FileReader();

      reader.onloadend = () =>
        dispatch({
          type: ActionTypes.SetImagePreviewBase64,
          payload: (reader as any).result
            .replace('data:', '')
            .replace(/^.+,/, ''),
        });

      reader.readAsDataURL(_event.target.files![0]);

      dispatch({
        type: ActionTypes.SetImageCrop,
        payload: objUrl,
      });
    };
    img.src = objUrl;
  };

  const onClickChooseFile = () => {
    if (inputRef && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.click();
    }
  };

  const onClickUseSelection = () => {
    const canvas =
      cropperRef && cropperRef.current && cropperRef.current.getCanvas();
    if (canvas) {
      dispatch({
        type: ActionTypes.SetImagePreview,
        payload: canvas.toDataURL(),
      });
      dispatch({ type: ActionTypes.UnsetImageCrop });
    }
  };

  const onClickUpload = useCallback(() => {
    resetSignMessage();
    if (!state.imagePreviewBase64) {
      toast.error('No image available');
      return;
    }

    const msg: CreateSiweMessageParameters = {
      address: address!,
      chainId: protocol?.chainId!,
      domain: `${window.location.host}`,
      uri: `${window.location.href}`,
      nonce: generateSiweNonce(),
      version: '1',
    };

    const siweMessage = createSiweMessage(msg);

    dispatch({
      type: ActionTypes.SetImageBase64,
      payload: state.imagePreviewBase64,
    });
    dispatch({ type: ActionTypes.SetChallengeMessage, payload: siweMessage });

    signMessage({ account: address!, message: siweMessage });
  }, [
    address,
    signMessage,
    protocol?.address,
    protocol?.chainId,
    state.imagePreviewBase64,
  ]);

  const onClickCancel = () => {
    if (inputRef && inputRef.current) {
      inputRef.current.files = null;
      dispatch({ type: ActionTypes.ResetImage });
    }
  };

  // after signing, start upload
  useEffect(() => {
    if (
      !signature ||
      !protocol?.address ||
      !protocol?.chainId ||
      !state.challengeMessage ||
      !state.imageBase64
    )
      return;

    upload && upload();
  }, [
    signature,
    protocol?.address,
    protocol?.chainId,
    state.challengeMessage,
    upload,
  ]);

  // after upload
  useEffect(() => {
    if (isErrorUpload && errorUpload)
      toast.error(`Upload failed with message: ${errorUpload}`, {
        toastId: 'direct-upload-error',
      });

    if (isSuccessUpload) {
      if (dataUpload.status === 200) {
        toast.success(`Upload successful`);
        dispatch({ type: ActionTypes.ResetUpload });
        successCallback && successCallback();
        return;
      }
      toast.error(`Upload failed with message: ${dataUpload.statusText}`);
    }
  }, [errorUpload, isErrorUpload, isSuccessUpload]);

  useEffect(() => {
    if (isPending) dispatch({ type: ActionTypes.EnableImagePending });
    else dispatch({ type: ActionTypes.DisableImagePending });
  }, [isPending]);

  return (
    <div className="relative flex max-w-full flex-col gap-4">
      {state.imageCrop ? (
        <div className="mx-auto flex w-[360px] flex-col gap-4 sm:w-auto sm:max-w-md md:max-w-xl">
          <Cropper
            stencilComponent={stencil}
            src={state.imageCrop}
            ref={cropperRef}
            className={'cropper'}
            boundaryComponent={StretchableBoundary}
            stencilProps={{
              aspectRatio,
              previewClassName: 'cropper-preview',
              handlerClassNames: {
                default: 'cropper-handler',
                eastNorth: 'cropper-handler',
              },
            }}
          />
          <div className="flex flex-row justify-end gap-4">
            <Button
              className="px-4 py-2 text-lg"
              onClick={() => onClickUseSelection()}
            >
              Choose crop
            </Button>
            <Button
              className="!border-red-700 !bg-red-500 px-4 py-2 text-lg hover:!bg-red-700"
              onClick={() => onClickCancel()}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div
            className={`group relative grid w-full place-items-center border border-gray-400 bg-gray-300 bg-cover bg-no-repeat dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 ${isCircle ? 'rounded-full' : 'rounded-lg'}`}
            style={{
              ...(aspectRatio > 1
                ? { paddingBottom: `${(1 / aspectRatio) * 100}%` }
                : { height: '240px', width: '240px', margin: 'auto' }),
              ...(state.imagePreview
                ? { backgroundImage: `url('${state.imagePreview}')` }
                : currentImage
                  ? { backgroundImage: `url('${currentImage}')` }
                  : {}),
            }}
          >
            {state.isImagePending ? (
              <span className="absolute flex flex-row gap-2 rounded-lg bg-[#333c] px-4 py-2">
                <span className="text-xs">
                  IPFS is updating. Please wait...
                </span>
                <span className="loading loading-spinner loading-xs"></span>
              </span>
            ) : (
              <div className="absolute">
                <Button
                  type="button"
                  onClick={onClickChooseFile}
                  className="cursor-pointer px-4 py-2"
                >
                  {state.imagePreview
                    ? 'Choose different image'
                    : 'Choose new image'}
                </Button>
              </div>
            )}
          </div>
          {state.imagePreview && (
            <div className="flex flex-row justify-end gap-4">
              <Button
                disabled={isPendingSignMessage || isLoadingUpload}
                className="px-4 py-2 text-lg"
                onClick={() => onClickUpload()}
              >
                {isPendingSignMessage && 'Sign in wallet...'}
                {isLoadingUpload && 'Waiting for upload...'}
                {!isPendingSignMessage && !isLoadingUpload && 'Upload & Save'}
              </Button>
              <Button
                disabled={isPendingSignMessage || isLoadingUpload}
                className="!border-red-700 !bg-red-500 px-4 py-2 text-lg hover:!bg-red-700"
                onClick={() => onClickCancel()}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      )}
      <input
        accept=".gif,.jpg,.jpeg,.png,.webp,.svg"
        type="file"
        id="file"
        ref={inputRef}
        onChange={onChangeFileInput}
        style={{ display: 'none' }}
      />
    </div>
  );
};
