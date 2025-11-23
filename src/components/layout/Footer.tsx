import { FaExternalLinkAlt } from "react-icons/fa";
import { Web3CreatorLogo } from "../icons/Web3CreatorLogo";
import { URL_DOCUMENTATION } from "./../../helpers/urls";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="row-start-3 flex flex-col flex-wrap items-center justify-center gap-6 bg-yieldz-400 px-4 py-16 text-sm text-yieldz-light-500 dark:border-t dark:border-t-yieldz-dark-300 dark:bg-yieldz-dark-600">
      <div className="grid w-full max-w-7xl grid-cols-12 gap-8 px-4 md:px-8">
        <div className="col-span-12 flex flex-col items-start gap-2 md:order-3 md:col-span-3">
          <span>
            <span className="font-bold">yieldz.cc</span> is a brand of
          </span>
          <span className="rounded-lg bg-yieldz-light-500 p-2">
            <a
              href="https://web3creator.xyz"
              target="_blank"
              referrerPolicy="no-referrer"
            >
              <Web3CreatorLogo className="h-12" />
            </a>
          </span>
          <span>&copy; {year} web3creator.xyz</span>
        </div>
        <div className="col-span-12 flex flex-col gap-4 md:order-2 md:col-span-3">
          <span className="font-bold">Socials</span>
          <div className="flex flex-row gap-4">
            <a
              href="https://link3.to/P5WF86KH"
              target="_blank"
              title="Follow us on x.com and stay up-to-date"
              referrerPolicy="no-referrer"
              className="flex flex-row items-center gap-2"
            >
              <span>link3.to</span> <FaExternalLinkAlt className="size-3" />
            </a>
          </div>
        </div>
        <div className="col-span-12 flex flex-col gap-4 md:col-span-6">
          <span className="font-bold">Resources</span>
          <div className="flex flex-col gap-2">
            <a
              href="https://docs.google.com/document/d/e/2PACX-1vSOqdo-hP0jRuNrcHxBglzwOEzp0j8NTwz75AyfZ3kZMhaceCcn0WN9Okw28ARGQV-Etn86GTuOkxSw/pub"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex flex-row items-center gap-2"
            >
              <span>Litepaper</span> <FaExternalLinkAlt className="size-3" />
            </a>
            <a
              href="https://docs.google.com/document/d/e/2PACX-1vReIw44i4gKlp8I-Y1zHxZB-ttHurSZuuKu8x1Kzqfx7poGIioy_N0mx9-cQID6GWwHaFt3ZXt3S0Bb/pub"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex flex-row items-center gap-2"
            >
              <span>Whitepaper</span> <FaExternalLinkAlt className="size-3" />
            </a>
            <a
              href="https://app.solidproof.io/projects/yieldz"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex flex-row items-center gap-2"
            >
              <span>Audit</span> <FaExternalLinkAlt className="size-3" />
            </a>
            <a
              href={URL_DOCUMENTATION}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex flex-row items-center gap-2"
            >
              <span>Documentation</span>
              <FaExternalLinkAlt className="size-3" />
            </a>
            <a
              href="https://github.com/web3-creator"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex flex-row items-center gap-2"
            >
              <span>GitHub</span>
              <FaExternalLinkAlt className="size-3" />
            </a>
          </div>
        </div>
        {/* <div className="col-span-12 flex flex-col gap-4 md:col-span-3">
          <span className="font-bold">Legal</span>
          <div className="flex flex-col gap-2">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
          </div>
        </div> */}
      </div>
    </footer>
  );
};
