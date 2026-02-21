import React from 'react';
import {
    TouchableOpacity,
    TouchableOpacityProps,
    ActivityIndicator,
    StyleSheet,
    View,
} from 'react-native';
import { Typography } from './Typography';
import { colors, borderRadius, spacing, shadows } from '../../theme';

interface ButtonProps extends TouchableOpacityProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    label: string;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    label,
    isLoading = false,
    disabled,
    leftIcon,
    rightIcon,
    style,
    ...props
}) => {
    const isPrimary = variant === 'primary';
    const isOutline = variant === 'outline';
    const isGhost = variant === 'ghost';

    const getBackgroundColor = () => {
        if (disabled && isPrimary) return colors.primarySoft;
        if (isPrimary) return colors.primary;
        if (variant === 'secondary') return colors.primarySoft;
        return 'transparent';
    };

    const getTextColor = () => {
        if (disabled && isPrimary) return '#FFFFFF';
        if (isPrimary) return '#FFFFFF';
        if (variant === 'secondary') return colors.primary;
        if (isOutline || isGhost) return colors.primary;
        return colors.textPrimary;
    };

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            disabled={disabled || isLoading}
            style={[
                styles.container,
                { backgroundColor: getBackgroundColor() },
                isOutline && styles.outlineStyle,
                isPrimary && !disabled && shadows.sm,
                (disabled || isLoading) && { opacity: 0.6 },
                style,
            ]}
            {...props}
        >
            {isLoading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <View style={styles.content}>
                    {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
                    <Typography
                        variant="button"
                        color={getTextColor()}
                        style={{ textAlign: 'center' }}
                    >
                        {label}
                    </Typography>
                    {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl, // Wider for soft appearance
        borderRadius: borderRadius.full, // App rule: Fully rounded
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52, // Large tap area
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    outlineStyle: {
        borderWidth: 1,
        borderColor: colors.border,
    },
    leftIcon: {
        marginRight: spacing.sm,
    },
    rightIcon: {
        marginLeft: spacing.sm,
    },
});
