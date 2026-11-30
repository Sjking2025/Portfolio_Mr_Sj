import type { CSSProperties, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

export type ClickSparkEasing = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'spring';
export type ClickSparkShape = 'line' | 'streak' | 'dot' | 'star';

export interface ClickSparkHandle {
  spark: (x?: number, y?: number) => void;
}

export interface ClickSparkProps {
  sparkColor?: string | string[];
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  sparkWidth?: number;
  duration?: number;
  easing?: ClickSparkEasing;
  extraScale?: number;
  shape?: ClickSparkShape;
  randomness?: number;
  gravity?: number;
  spread?: number;
  direction?: number;
  glow?: number;
  ring?: boolean;
  layer?: 'front' | 'back';
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

declare const ClickSpark: ForwardRefExoticComponent<
  ClickSparkProps & RefAttributes<ClickSparkHandle>
>;

export default ClickSpark;
