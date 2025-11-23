import { PropsWithChildren, useContext, useReducer } from 'react';
import { ActionMap, createContext } from '../helpers';

export type ImageUploadStateType = {
  isLoading: boolean;
  imageCrop: string | null;
  imagePreview: string | null;
  imagePreviewBase64: string | null;
  imageBase64: string | null;
  challengeMessage: string | null;
  signature: string | null;
  isUploadActive: boolean;
  isImagePending: boolean;
};

export const initialState: ImageUploadStateType = {
  isLoading: true,
  imageCrop: null,
  imagePreview: null,
  imagePreviewBase64: null,
  imageBase64: null,
  challengeMessage: null,
  signature: null,
  isUploadActive: false,
  isImagePending: false,
};

export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',

  SetImageCrop = 'SET_IMAGE_CROP',
  UnsetImageCrop = 'UNSET_IMAGE_CROP',

  SetImagePreview = 'SET_IMAGE_PREVIEW',
  UnsetImagePreview = 'UNSET_IMAGE_PREVIEW',
  SetImagePreviewBase64 = 'SET_IMAGE_PREVIEW_BASE64',
  UnsetImagePreviewBase64 = 'UNSET_IMAGE_PREVIEW_BASE64',
  SetImageBase64 = 'SET_IMAGE_BASE64',
  UnsetImageBase64 = 'UNSET_IMAGE_BASE64',
  SetChallengeMessage = 'SET_CHALLENGE_MESSAGE',
  UnsetChallengeMessage = 'UNSET_CHALLENGE_MESSAGE',
  SetSignature = 'SET_SIGNATURE',
  UnsetSignature = 'UNSET_SIGNATURE',

  EnableUploadActive = 'ENABLE_UPLOAD_ACTIVE',
  DisableUploadActive = 'DISABLE_UPLOAD_ACTIVE',

  EnableImagePending = 'ENABLE_IMAGE_PENDING',
  DisableImagePending = 'DISABLE_IMAGE_PENDING',

  ResetImage = 'RESET_IMAGE',
  ResetUpload = 'RESET_UPLOAD',
}

type ImageUploadStateActionPayloads = {
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;
  [ActionTypes.SetImageCrop]: string;
  [ActionTypes.UnsetImageCrop]: undefined;
  [ActionTypes.SetImagePreview]: string;
  [ActionTypes.UnsetImagePreview]: undefined;
  [ActionTypes.SetImagePreviewBase64]: string;
  [ActionTypes.UnsetImagePreviewBase64]: undefined;
  [ActionTypes.SetChallengeMessage]: string;
  [ActionTypes.UnsetChallengeMessage]: undefined;
  [ActionTypes.SetSignature]: string;
  [ActionTypes.UnsetSignature]: undefined;
  [ActionTypes.SetImageBase64]: string;
  [ActionTypes.UnsetImageBase64]: undefined;
  [ActionTypes.EnableUploadActive]: undefined;
  [ActionTypes.DisableUploadActive]: undefined;
  [ActionTypes.EnableImagePending]: undefined;
  [ActionTypes.DisableImagePending]: undefined;
  [ActionTypes.ResetImage]: undefined;
  [ActionTypes.ResetUpload]: undefined;
};

export type ImageUploadStateActions =
  ActionMap<ImageUploadStateActionPayloads>[keyof ActionMap<ImageUploadStateActionPayloads>];

const reducer = (
  state: ImageUploadStateType,
  action: ImageUploadStateActions,
): ImageUploadStateType => {
  switch (action.type) {
    case ActionTypes.EnableLoading:
      return {
        ...state,
        isLoading: true,
      };

    case ActionTypes.DisableLoading:
      return {
        ...state,
        isLoading: false,
      };

    case ActionTypes.SetImageCrop:
      return { ...state, imageCrop: action.payload };

    case ActionTypes.UnsetImageCrop:
      return { ...state, imageCrop: null };

    case ActionTypes.SetImagePreview:
      return {
        ...state,
        imagePreview: action.payload,
        imagePreviewBase64: action.payload.split(',')[1],
      };

    case ActionTypes.UnsetImagePreview:
      return {
        ...state,
        imagePreview: null,
        imagePreviewBase64: null,
      };

    case ActionTypes.SetImagePreviewBase64:
      return { ...state, imagePreviewBase64: action.payload };

    case ActionTypes.SetImageBase64:
      return { ...state, imageBase64: action.payload };

    case ActionTypes.UnsetImageBase64:
      return { ...state, imageBase64: null };

    case ActionTypes.SetChallengeMessage:
      return { ...state, challengeMessage: action.payload };

    case ActionTypes.UnsetChallengeMessage:
      return { ...state, challengeMessage: null };

    case ActionTypes.SetSignature:
      return { ...state, signature: action.payload };

    case ActionTypes.UnsetSignature:
      return { ...state, signature: null };

    case ActionTypes.EnableUploadActive:
      return { ...state, isImagePending: true };

    case ActionTypes.DisableUploadActive:
      return { ...state, isImagePending: false };

    case ActionTypes.EnableImagePending:
      return { ...state, isImagePending: true };

    case ActionTypes.DisableImagePending:
      return { ...state, isImagePending: false };

    case ActionTypes.ResetImage:
      return {
        ...state,
        imageCrop: null,
        imagePreview: null,
        imagePreviewBase64: null,
        imageBase64: null,
      };

    case ActionTypes.ResetUpload:
      return {
        ...state,
        ...initialState,
      };

    default:
      return state;
  }
};

export const ImageUploadStateContext = createContext<
  ImageUploadStateType,
  ImageUploadStateActions
>(initialState);

export const useImageUploadStateContext = () => {
  const context = useContext(ImageUploadStateContext);

  if (context === undefined)
    throw new Error(
      'useImageUploadStateContext was used outside of its Provider',
    );

  return context;
};

const ImageUploadProvider = function ({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ImageUploadStateContext.Provider value={{ state, dispatch }}>
      {children}
    </ImageUploadStateContext.Provider>
  );
};

export default ImageUploadProvider;
