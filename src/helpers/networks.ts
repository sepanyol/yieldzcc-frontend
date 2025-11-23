import { defineChain } from "viem";
import {
  // arbitrum,
  // avalanche,
  // bsc,
  Chain,
  hardhat,
  // localhost,
  // mainnet,
  // polygon,
  sonic,
} from "viem/chains";

// export chains
export { sonic };
export const sonicTestnet = defineChain({
  id: 57_054,
  name: "Sonic Blaze Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "Sonic",
    symbol: "S",
  },
  rpcUrls: {
    default: { http: ["https://rpc.blaze.soniclabs.com"] },
  },
  blockExplorers: {
    default: {
      name: "Sonic Blaze Testnet Explorer",
      url: "https://testnet.sonicscan.org/",
    },
  },
  testnet: true,
});

export const DefaultChain = sonic;
export const DefaultChainId = DefaultChain.id;

export enum SupportedChainIds {
  // Mainnet = mainnet.id,
  // Arbitrum = arbitrum.id,
  Sonic = sonic.id,
  SonicTestnet = sonicTestnet.id,
  // Polygon = polygon.id,
  // Bsc = bsc.id,
  // Avalanche = avalanche.id,
}

export const chains: Chain[] = [
  // mainnet,
  // arbitrum,
  sonic,
  sonicTestnet,
  // polygon,
  // bsc,
  // avalanche,
  ...(import.meta.env.NODE_ENV === "development" ? [hardhat] : []),
];

export const getChainById = (chainId: number) => {
  for (const chain of Object.values(chains))
    if ("id" in chain) if (chain.id === chainId) return chain;

  throw new Error(`Chain with id ${chainId} not found`);
};
