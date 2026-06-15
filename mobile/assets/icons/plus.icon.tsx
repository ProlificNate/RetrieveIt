import React from 'react';
import Svg, { Path } from 'react-native-svg';

const PlusIcon = ({ color = '#000', size = 20 }: { color?: string, size?: number }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path
        d="M9.99999 4.16602V15.8327M4.16666 9.99935H15.8333"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default PlusIcon;
