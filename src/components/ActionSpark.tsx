import React, { forwardRef } from 'react';
import ClickSpark, { type ClickSparkHandle, type ClickSparkProps } from '@/components/ClickSpark';
import { useTheme } from '@/contexts/ThemeContext';

interface ActionSparkProps extends Omit<ClickSparkProps, 'sparkColor'> {
  sparkColor?: string | string[];
  fullWidth?: boolean;
}

/**
 * Restrained, theme-aware ClickSpark wrapper for intentional action controls
 * (primary CTAs, copy confirmations, theme swatches, and demo launches).
 */
const ActionSpark = forwardRef<ClickSparkHandle, ActionSparkProps>(
  (
    {
      children,
      sparkColor,
      sparkSize = 8,
      sparkRadius = 22,
      sparkCount = 8,
      sparkWidth = 1.6,
      duration = 360,
      easing = 'ease-out',
      shape = 'line',
      randomness = 0.22,
      glow = 0.35,
      fullWidth = false,
      style,
      className = '',
      ...rest
    },
    ref
  ) => {
    const { currentTheme } = useTheme();
    const resolvedColors = sparkColor ?? [
      currentTheme.preview.primary,
      currentTheme.preview.accent,
      '#ffffff',
    ];

    return (
      <ClickSpark
        ref={ref}
        sparkColor={resolvedColors}
        sparkSize={sparkSize}
        sparkRadius={sparkRadius}
        sparkCount={sparkCount}
        sparkWidth={sparkWidth}
        duration={duration}
        easing={easing}
        shape={shape}
        randomness={randomness}
        glow={glow}
        className={className}
        style={{
          width: fullWidth ? '100%' : 'auto',
          height: 'auto',
          display: fullWidth ? 'block' : 'inline-flex',
          ...style,
        }}
        {...rest}
      >
        {children}
      </ClickSpark>
    );
  }
);

ActionSpark.displayName = 'ActionSpark';

export default ActionSpark;
