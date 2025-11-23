// import { createTheme, ThemeProvider, useTheme } from "@mui/material";
import {
  LineChart as LineChartOrig,
  LineChartProps as LineChartPropsOrig,
} from '@mui/x-charts';

import { axisClasses } from '@mui/x-charts/ChartsAxis';
import { useTheme } from '../../../hooks/useTheme';

export const LineChart = ({ ...props }: LineChartPropsOrig) => {
  const { theme } = useTheme();
  const customizedProps: LineChartPropsOrig = {
    ...props,
    height: props.height || 300,
    series: props.series.map((series) => ({
      ...series,
      showMark: false,
      color: theme == 'dark' ? '#aa8ee2' : '#5d23d1',
    })),
    margin: {
      top: props.margin?.top || 20,
      bottom: props.margin?.bottom || 55,
      left: props.margin?.left || 65,
      right: props.margin?.right || 20,
    },
    sx: () => ({
      [`.${axisClasses.root}`]: {
        [`.${axisClasses.tick}, .${axisClasses.line}`]: {
          stroke: theme == 'dark' ? '#eaeaf1' : '#34343c',
        },
        [`.${axisClasses.tickLabel}`]: {
          fill: theme == 'dark' ? '#eaeaf1' : '#34343c',
        },
      },
    }),
  };

  return <LineChartOrig {...customizedProps} />;
};
