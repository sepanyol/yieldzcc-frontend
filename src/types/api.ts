export type BaseResponse<T extends {} = {}> = T;

export type BaseListResponse<T extends {} = {}> = {
  count: number;
  countAll: number;
  items: BaseResponse<T>[];
};
