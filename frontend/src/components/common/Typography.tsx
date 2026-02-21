import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { typography } from '../../theme';

interface TypographyProps extends TextProps {
    variant?: keyof typeof typography;
    color?: string;
    align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Typography: React.FC<TypographyProps> = ({
    variant = 'body',
    color,
    align,
    style,
    children,
    ...props
}) => {
    const baseStyle = typography[variant];
    return (
        <Text
            style={[
                baseStyle,
                color && { color },
                align && { textAlign: align },
                style,
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};
