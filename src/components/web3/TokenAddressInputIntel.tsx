import { Address } from 'viem';
import { useProtocolToken } from './../../hooks/useProtocolToken';
import { TokenAddressInput } from './TokenAddressInput';

type TokenAddressInputIntelProps = {
  chainId: number;
  disabled?: boolean;
  name?: string;
  tokenAddress: string | Address;
  onChangeAddress: (value: string | Address) => void;
};
export const TokenAddressInputIntel = ({
  chainId,
  disabled = false,
  name,
  tokenAddress,
  onChangeAddress,
}: TokenAddressInputIntelProps) => {
  const {
    data: token,
    isFetching,
    isInvalid,
  } = useProtocolToken({
    address: tokenAddress as Address,
    chainId,
  });

  const handleOnChangeAddress = (value: string | Address) => {
    onChangeAddress(value);
  };

  return (
    <TokenAddressInput
      name={name}
      onChangeAddress={handleOnChangeAddress}
      showLoader={isFetching}
      showNotFound={!isFetching && isInvalid}
      token={token}
      tokenAddress={tokenAddress}
      disabled={disabled}
    />
  );
};
