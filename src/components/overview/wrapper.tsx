import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { HeroIntroduction } from '../layout/HeroIntroduction';
import { OverviewFilters } from './../overview/filters';
import { OverviewList } from './../overview/list';

export const OverviewWrapper = () => {
  return (
    <>
      <HeroIntroduction />
      <div className="flex w-full flex-col gap-4 lg:gap-8">
        <OverviewFilters />
        <OverviewList />
        <Tooltip id="tt-right" place="right" className="z-20" />
      </div>
    </>
  );
};
