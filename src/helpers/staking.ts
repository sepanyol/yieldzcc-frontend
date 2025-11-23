export const calculateAPR = (
  totalRewards: bigint,
  lockPeriod: bigint,
  staked: bigint,
): number =>
  ((31536000 / Number(lockPeriod)) * Number(totalRewards)) / Number(staked);

export const calculateAPY = (
  totalRewards: bigint,
  lockPeriod: bigint,
  staked: bigint,
): number =>
  (1 +
    calculateAPR(totalRewards, lockPeriod, staked) /
      (31536000 / Number(lockPeriod))) **
    (31536000 / Number(lockPeriod)) -
  1;
