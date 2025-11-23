import { isNumber } from 'lodash';
import { getUiLang } from './ui';

export const toReadableNumber = (
  amount: bigint | number = 0n,
  decimals: bigint | number = 0n,
  options?: {
    maximumFractionDigits?: number;
    minimumFractionDigits?: number;
    style?: 'decimal' | 'percent';
    compact?: boolean;
  },
): string => {
  const no = amount == 0n ? 0 : Number(amount) / 10 ** Number(decimals);

  let maximumFractionDigits = isNumber(options?.maximumFractionDigits)
    ? options?.maximumFractionDigits
    : 7;
  let minimumFractionDigits = isNumber(options?.minimumFractionDigits)
    ? options?.minimumFractionDigits
    : 2;

  if (no && minimumFractionDigits && maximumFractionDigits) {
    const noPos = no < 0 ? no * -1 : no;
    while (noPos < 1 / 10 ** minimumFractionDigits) {
      minimumFractionDigits++;
      if (minimumFractionDigits > maximumFractionDigits)
        maximumFractionDigits = minimumFractionDigits + 3;
    }
  }

  if (options?.compact) return formatCompactNumber(no);

  return no.toLocaleString(getUiLang(), {
    maximumFractionDigits,
    minimumFractionDigits,
    style: options?.style || 'decimal',
  });
};

export const formatCompactNumber = (number: bigint | number) => {
  const formatter = Intl.NumberFormat('en', {
    notation: 'compact',
    minimumFractionDigits: 1,
    maximumFractionDigits: 4,
  });
  return formatter.format(Number(number));
};
