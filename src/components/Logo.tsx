import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect, Path } from 'react-native-svg';

type Props = {
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export default function Logo({ size = 96, style }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <Defs>
        <LinearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#1F6FEB" />
          <Stop offset="1" stopColor="#6A3DE8" />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="url(#bg)" />
      <Rect x="19" y="19" width="62" height="62" rx="14" fill="#FFFFFF" />
      <Path
        d="M35 51 L45 61 L66 39"
        stroke="#1F6FEB"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}


