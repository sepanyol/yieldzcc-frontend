import { FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router';
import { Button } from '../shared/Button';
import { URL_DOCUMENTATION } from './../../helpers/urls';
import { Tile } from './tile';

export const HeroIntroduction = () => {
  return (
    <Tile
      className="relative border-none bg-cover bg-center bg-no-repeat text-yieldz-light-500 saturate-50 dark:bg-opacity-90 dark:bg-blend-soft-light dark:grayscale-[0.8] dark:saturate-200"
      style={{ backgroundImage: `url('/hero-bg.jpg')` }}
    >
      <div className="flex min-h-96 flex-row items-center">
        <div className="mx-auto w-full max-w-4xl">
          <div className="flex w-full flex-row items-center justify-center gap-16 text-center xl:justify-start xl:text-left">
            {/* <LogoStandalone className="max-h-48 min-w-24 sm:min-w-48" /> */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <p className="text-3xl font-bold">
                  Boost Your Project&apos;s Utility
                </p>
                <p className="text-xl font-bold">
                  Effortless Staking <br className="md:hidden" /> with Rewards
                  That Matter
                </p>
                <p className="max-w-md text-sm leading-6">
                  With us, you can transform your project into a thriving
                  ecosystem by adding{' '}
                  <span className="font-bold">
                    seamless staking, flexible rewards, and long-term
                    incentives.
                  </span>
                  <br />
                  <br />
                  <span className="text-base font-bold">
                    Easy to deploy, powerful in impact!
                  </span>
                </p>
              </div>
              <div className="flex w-full flex-row justify-center gap-4 xl:justify-start">
                <Link to="/create">
                  <Button
                    type="button"
                    className="!bg-yieldz-200/40 hover:!bg-yieldz-200/70 dark:!bg-yieldz-dark-300/70 dark:hover:!bg-yieldz-dark-300"
                  >
                    Deploy Staking
                  </Button>
                </Link>
                <Link to={URL_DOCUMENTATION} target="_blank">
                  <Button
                    type="button"
                    className="flex flex-row items-center gap-2 !bg-yieldz-200/20 hover:!bg-yieldz-200/40"
                  >
                    <span>Learn more</span>{' '}
                    <FaExternalLinkAlt className="size-3" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Tile>
  );
};
