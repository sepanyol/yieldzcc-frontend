import {
  Checkbox,
  Field,
  Input,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { forwardRef, useContext } from "react";
import { FaFilter } from "react-icons/fa6";
import { MdCheckBox, MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { useNavigate } from "react-router";
import { Button } from "../shared/Button";
import { getChainById } from "./../../helpers/networks";
import {
  ActionTypes,
  OverviewStateContext,
} from "./../../state/overview/OverviewStateProvider";

export const FilterButton = forwardRef<HTMLButtonElement>(
  (props: any, ref: any) => (
    <button
      ref={ref}
      {...props}
      className="relative flex w-full flex-row items-center justify-center gap-2 rounded-lg border border-gray-400 bg-gray-300 p-2 text-gray-700 hover:border-gray-500 hover:bg-gray-400 data-[open]:border-gray-500 data-[open]:bg-gray-400 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-600 dark:text-yieldz-light-500/80 dark:hover:border-yieldz-200/20 dark:hover:bg-yieldz-200/20 dark:data-[open]:border-yieldz-200/20 dark:data-[open]:bg-yieldz-200/20"
    />
  )
);

FilterButton.displayName = "FilterButton";

export const OverviewFilters = () => {
  let navigate = useNavigate();
  const { state, dispatch } = useContext(OverviewStateContext);

  return (
    <div className="grid grid-cols-12 gap-4">
      <Field className="order-0 col-span-8 lg:col-span-6">
        <Input
          placeholder="Enter name, symbol, address..."
          onChange={(event) => {
            event.stopPropagation();
            dispatch({
              type: ActionTypes.SetSearchTerm,
              payload: event.target.value,
            });
          }}
          autoComplete="off"
          className="w-full rounded-lg border border-gray-400 bg-gray-300 p-2 px-4 py-2 text-gray-600 placeholder:text-gray-600 focus:outline focus:outline-1 focus:outline-gray-600 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-600 dark:text-yieldz-light-500/80 dark:placeholder:text-yieldz-light-500/40"
        />
      </Field>

      <Button
        onClick={() => {
          navigate(`/create`);
        }}
        className="order-0 col-span-4 lg:order-1 lg:col-span-2"
      >
        Deploy <span className="hidden sm:inline">Staking</span>
      </Button>

      <div className="order-0 col-span-6 md:col-span-6 lg:col-span-2">
        <Listbox
          value={state.networksSelected}
          onChange={(networks: number[]) =>
            dispatch({
              type: ActionTypes.SelectNetworks,
              payload: networks,
            })
          }
          multiple
        >
          <ListboxButton as={FilterButton}>
            {state.networksSelected.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 flex-row items-center justify-center rounded-full border-yieldz-400 bg-yieldz-400 text-xs text-yieldz-light-500">
                {state.networksSelected.length}
              </span>
            )}
            <span className="flex flex-row items-center gap-2">
              Networks <FaFilter />
            </span>
          </ListboxButton>
          <ListboxOptions
            anchor="bottom"
            className="min-w-1/2 md:min-w-1/6 z-20 mt-4 w-auto rounded-lg border border-gray-400 bg-gray-300 p-2 pr-3 text-gray-600 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80"
          >
            <Field className="flex items-center justify-end gap-2 border-b pb-2 border-b-yieldz-dark-300">
              <Checkbox
                checked={state.showTestnet}
                onChange={() =>
                  dispatch({
                    type: state.showTestnet
                      ? ActionTypes.DisableShowTestnet
                      : ActionTypes.EnableShowTestnet,
                  })
                }
                className="group block size-4"
              >
                {state.showTestnet ? (
                  <MdCheckBox className="size-4" />
                ) : (
                  <MdOutlineCheckBoxOutlineBlank className="size-4" />
                )}
              </Checkbox>
              <Label className="text-xs">Show testnets</Label>
            </Field>

            {state.networks
              .map(getChainById)
              .filter((network) =>
                state.showTestnet ? true : !network.testnet
              )
              .sort((network) => (network.testnet ? 1 : -1))
              .map((network) => (
                <ListboxOption
                  key={network.id}
                  value={network.id}
                  className="flex cursor-pointer flex-row items-center gap-2 [&:not(:first-child)]:mt-2"
                >
                  {state.networksSelected.includes(network.id) ? (
                    <MdCheckBox className="h-6 w-6" />
                  ) : (
                    <MdOutlineCheckBoxOutlineBlank className="h-6 w-6" />
                  )}
                  {network.name}
                </ListboxOption>
              ))}
          </ListboxOptions>
        </Listbox>
      </div>

      <div className="order-0 col-span-6 md:col-span-6 lg:col-span-2">
        <Listbox
          value={state.apySelected}
          onChange={(apy: number) =>
            dispatch({
              type: ActionTypes.SelectApy,
              payload: apy,
            })
          }
        >
          <ListboxButton as={FilterButton}>
            {state.apySelected > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 flex-row items-center justify-center rounded-full border-yieldz-400 bg-yieldz-400 text-xs text-yieldz-light-500" />
            )}

            {state.apySelected > 0 ? (
              `APY > ${state.apySelected}%`
            ) : (
              <span className="flex flex-row items-center gap-2">
                APY <FaFilter />
              </span>
            )}
          </ListboxButton>
          <ListboxOptions
            anchor="bottom"
            className="z-20 mt-4 w-1/2 rounded-lg border border-gray-400 bg-gray-300 p-2 text-gray-600 md:w-1/6 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80"
          >
            {[0, 1, 5, 10, 25, 50, 100, 250].map((apy) => (
              <ListboxOption
                key={apy}
                value={apy}
                className="flex cursor-pointer flex-row items-center gap-2 [&:not(:first-child)]:mt-2"
              >
                {state.apySelected == apy ? (
                  <MdCheckBox className="h-6 w-6" />
                ) : (
                  <MdOutlineCheckBoxOutlineBlank className="h-6 w-6" />
                )}{" "}
                {apy === 0 ? "Show all" : `> ${apy}%`}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Listbox>
      </div>
    </div>
  );
};
