import { padStart } from 'lodash';
import { useState } from 'react';
import ReactCountdown from 'react-countdown';
import { useInterval } from 'usehooks-ts';

type CountdownProps = {
  tsNow: number;
  tsEnd: number;
  full?: boolean;
};

export const Countdown = ({ tsNow, tsEnd, full = false }: CountdownProps) => {
  const [nowStore, setNowStore] = useState(tsNow);

  useInterval(() => setNowStore(nowStore + 1000), tsEnd > tsNow ? 1000 : null);

  const renderer = ({ days, hours, minutes, seconds, completed }: any) => {
    if (!completed) {
      if (full) {
        const times = [];
        if (days > 0) times.push(`${days}d`);
        if (days > 0 || hours > 0) times.push(`${padStart(hours, 2, '0')}h`);
        if (days > 0 || hours > 0 || minutes > 0)
          times.push(`${padStart(minutes, 2, '0')}m`);
        if (days > 0 || hours > 0 || minutes > 0 || seconds > 0)
          times.push(`${padStart(seconds, 2, '0')}s`);
        return <span>{times.join(' ')}</span>;
      } else {
        let no = 0;
        let unit = 'd';
        if (days > 0) {
          no = days;
        } else if (hours > 0) {
          no = hours;
          unit = 'h';
        } else if (minutes > 0) {
          no = minutes;
          unit = 'm';
        } else if (seconds > 0) {
          no = seconds;
          unit = 's';
        }
        return (
          <span>
            in {no}
            {unit}
          </span>
        );
      }
    }
    return '';
  };

  return (
    <ReactCountdown
      autoStart={true}
      date={tsEnd}
      renderer={renderer}
      now={() => nowStore}
    />
  );
};
