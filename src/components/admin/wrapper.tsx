import { toLower } from 'lodash';

import { useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa6';
import { useNavigate, useParams } from 'react-router';
import { Address } from 'viem';
import { useAccount } from './../../hooks/useAccount';
import { useProtocolDetails } from './../../hooks/useProtocolDetails';
import {
  ActionTypes,
  useDetailsStateContext,
} from './../../state/details/DetailsStateProvider';
import { ProtocolType } from './../../types/protocol';
import { ActionsFeesConfig } from './ActionFeesConfig';
import FeeConfigProvider from './FeeConfigProvider';
import { AdminHeaderUploadComponent } from './HeaderUpload';
import { AdminInjectRewardsComponent } from './InjectRewards';
import { AdminLogoUploadComponent } from './LogoUpload';
import { OverTimeConfig } from './OverTimeConfig';
import OverTimeConfigProvider from './OverTimeConfigProvider';
import { AdminStatusComponent } from './Status';
import { TimeLockConfig } from './TimeLockConfig';

export const AdminWrapper = () => {
  const { address, isConnected } = useAccount();
  const { state, dispatch } = useDetailsStateContext();
  const { address: protocolAddress } = useParams<{ address: Address }>();
  const navigate = useNavigate();

  useProtocolDetails();

  useEffect(() => {
    protocolAddress &&
      dispatch({
        type: ActionTypes.SetProtocolAddress,
        payload: protocolAddress,
      });
    return () => dispatch({ type: ActionTypes.Reset });
  }, [protocolAddress]);

  if (
    !isConnected ||
    !state.protocol ||
    toLower(state.owner) !== toLower(address)
  )
    return <></>;

  return (
    <>
      <div className="mx-auto flex w-full max-w-3xl flex-row">
        <span
          onClick={() => {
            navigate(`/details/${protocolAddress}`);
          }}
          className="flex cursor-pointer flex-row items-center gap-2"
        >
          <FaArrowLeft /> <span>Back</span>
        </span>
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <AdminHeaderUploadComponent />
        <AdminLogoUploadComponent />

        {/* action fees configurations */}
        {state.protocol.type === ProtocolType.FEEABLE && (
          <FeeConfigProvider>
            <ActionsFeesConfig />
          </FeeConfigProvider>
        )}

        {/* overtime configurations */}
        {state.protocol.type === ProtocolType.OVERTIME && (
          <OverTimeConfigProvider>
            <OverTimeConfig />
          </OverTimeConfigProvider>
        )}

        {/* overtime configurations */}
        {state.protocol.type === ProtocolType.LOCKED && (
          <TimeLockConfig
            address={state.protocol.address}
            chainId={state.protocol.chainId}
          />
        )}

        {state.protocol.type !== ProtocolType.OVERTIME && (
          <>
            <AdminInjectRewardsComponent />
            <AdminStatusComponent />
          </>
        )}
      </div>
    </>
  );
};
