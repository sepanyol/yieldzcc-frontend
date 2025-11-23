import { get } from 'lodash';
import { Chain } from 'viem';
import { sonic, sonicTestnet } from './../../helpers/networks';

const ChainIcons: { [chainId: number]: string } = {
  [sonic.id]: `/chains/sonic-white.svg`,
  [sonicTestnet.id]: `/chains/sonic-white.svg`,
};

type CustomChainIconProps = { chain: Chain };

export const CustomChainIcon = ({ chain }: CustomChainIconProps) => {
  const src = get(ChainIcons, chain.id, null);
  return src ? (
    <img
      src={ChainIcons[`${chain.id}`]}
      alt={chain.name}
      width={20}
      height={20}
    />
  ) : (
    <span className="size-5 rounded-full bg-yieldz-0">&nbsp;</span>
  );
};
