import React from 'react';
import Svg, { Path } from 'react-native-svg';

const ChecCircleFilled = ({ color = '#02AE36', size = 28 }: { color?: string, size?: number }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 27 28" fill="none">
      <Path
        d="M13.5003 0.666504C6.14033 0.666504 0.166992 6.63984 0.166992 13.9998C0.166992 21.3598 6.14033 27.3332 13.5003 27.3332C20.8603 27.3332 26.8337 21.3598 26.8337 13.9998C26.8337 6.63984 20.8603 0.666504 13.5003 0.666504ZM10.8337 20.6665L4.16699 13.9998L6.04699 12.1198L10.8337 16.8932L20.9537 6.77317L22.8337 8.6665L10.8337 20.6665Z"
        fill={color}
      />
    </Svg>
  );
};

export default ChecCircleFilled;
