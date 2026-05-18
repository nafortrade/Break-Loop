import { Dimensions, View } from 'react-native';
import Svg, { Polyline, Line } from 'react-native-svg';
import { sensorSeries } from '../data/mockSensors';

export function RiskChart() {
  const w = Dimensions.get('window').width - 80;
  const h = 120;
  const max = 100;
  const points = sensorSeries
    .map((p, i) => `${(i / (sensorSeries.length - 1)) * w},${h - (p.motion / max) * h}`)
    .join(' ');
  return (
    <View>
      <Svg width={w} height={h}>
        <Line x1="0" y1={h} x2={w} y2={h} stroke="#DDE8FF" strokeWidth="2" />
        <Polyline points={points} fill="none" stroke="#5A8FFF" strokeWidth="4" />
      </Svg>
    </View>
  );
}
