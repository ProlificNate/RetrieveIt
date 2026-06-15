import React from 'react';
import Svg, { Path } from 'react-native-svg';

const HomeIcon = ({ color = '#000', size = 24 }: { color?: string; size?: number }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Roof */}
      <Path
        d="M3 10.182L12 3L21 10.182V21H15.5V15.5C15.5 14.672 14.828 14 14 14H10C9.172 14 8.5 14.672 8.5 15.5V21H3V10.182Z"
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default HomeIcon;
