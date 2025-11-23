import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Tile } from '../layout/tile';
import { getChainById } from './../../helpers/networks';
import { useDetailsStateContext } from './../../state/details/DetailsStateProvider';

export const OwnershipDetails = () => {
  const { state } = useDetailsStateContext();

  const [blockExplorer, setBlockExporer] = useState<string | null>(null);

  useEffect(() => {
    if (!state.protocol?.chainId) return;
    const _blockExplorer = getChainById(state.protocol.chainId).blockExplorers;
    if (_blockExplorer) setBlockExporer(_blockExplorer.default.url);
  }, [state.protocol?.chainId]);

  if (!state.protocol) return <></>;

  return (
    state.protocol && (
      <Tile className="col-span-6 flex flex-col gap-4">
        <span className="w-full font-bold">Protocol Information</span>
        <div className="flex flex-col">
          <span>Owner:</span>
          <span className="font-mono sm:text-lg">
            {blockExplorer ? (
              <Link
                className="underline hover:text-green-600 hover:no-underline"
                to={`${blockExplorer}/address/${state.owner}`}
              >
                {state.owner}
              </Link>
            ) : (
              state.owner
            )}
          </span>
        </div>
        <div className="flex flex-col">
          <span>Staking Token:</span>
          <span className="font-mono sm:text-lg">
            {blockExplorer ? (
              <Link
                className="underline hover:text-green-600 hover:no-underline"
                to={`${blockExplorer}/token/${state.protocol.stakingToken.address}`}
              >
                {state.protocol.stakingToken.address}
              </Link>
            ) : (
              state.protocol.stakingToken.address
            )}
          </span>
        </div>
        <div className="flex flex-col">
          <span>Reward Token:</span>
          <span className="font-mono sm:text-lg">
            {blockExplorer ? (
              <Link
                className="underline hover:text-green-600 hover:no-underline"
                to={`${blockExplorer}/token/${state.protocol.rewardToken.address}`}
              >
                {state.protocol.rewardToken.address}
              </Link>
            ) : (
              state.protocol.rewardToken.address
            )}
          </span>
        </div>
      </Tile>
    )
  );
};
