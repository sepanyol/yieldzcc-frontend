import { Address } from 'viem';
import apiUrl from './api';

const endpoint = 'charts';

type ChartTypes = 'staked' | 'stakers' | 'apy';

const fetchChart = async (chart: ChartTypes) => async (address: Address) =>
  fetch(`${apiUrl}/${endpoint}/${chart}/${address}`);

export const fetchChartAPY = await fetchChart('apy');
export const fetchChartStaked = await fetchChart('staked');
export const fetchChartStakers = await fetchChart('stakers');
