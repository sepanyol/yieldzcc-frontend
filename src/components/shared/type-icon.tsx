import { FiUnlock } from 'react-icons/fi';
import { LuHandCoins } from 'react-icons/lu';
import { MdOutlineLockClock } from 'react-icons/md';
import { RiSwap2Fill } from 'react-icons/ri';
import { RxTimer } from 'react-icons/rx';
import { ProtocolType } from './../../types/protocol';

export const ProtocolTypeIcon = ({ type }: { type: ProtocolType }) => {
  if (type === ProtocolType.SIMPLE)
    return (
      <FiUnlock
        className="size-6"
        data-tooltip-id="tt-right"
        data-tooltip-content="Earn Rewards, No Lock"
      />
    );
  if (type === ProtocolType.FEEABLE)
    return (
      <LuHandCoins
        className="size-6"
        data-tooltip-id="tt-right"
        data-tooltip-content="Earn Rewards From Fees"
      />
    );
  if (type === ProtocolType.OVERTIME)
    return (
      <RxTimer
        className="size-6"
        data-tooltip-id="tt-right"
        data-tooltip-content="Over Time Staking"
      />
    );
  if (type === ProtocolType.LOCKED)
    return (
      <MdOutlineLockClock
        className="size-6"
        data-tooltip-id="tt-right"
        data-tooltip-content="Lock Stake, Earn Continuous Rewards"
      />
    );
  return (
    <RiSwap2Fill
      className="size-6 -scale-x-100 transform"
      data-tooltip-id="tt-right"
      data-tooltip-content="Lock Stake, Earn Specific Reward"
    />
  );
};
