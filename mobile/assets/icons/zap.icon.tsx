import React from 'react';
import Svg, { Path } from 'react-native-svg';

const ZapIcon = ({ color = '#007DFB', size = 24 }: { color?: string, size?: number }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default ZapIcon;
