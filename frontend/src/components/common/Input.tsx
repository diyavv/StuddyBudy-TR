import React, { useState } from 'react';
import {
    View,
    TextInput,
    TextInputProps,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { Typography } from './Typography';
import { colors, borderRadius, spacing } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    helperText?: string;
    isPassword?: boolean;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    helperText,
    isPassword,
    style,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const getBorderColor = () => {
        if (error) return colors.error;
        if (isFocused) return colors.primary;
        return colors.border;
    };

    return (
        <View style={styles.container}>
            {label && (
                <Typography variant="bodySmall" color={colors.textPrimary} style={styles.label}>
                    {label}
                </Typography>
            )}

            <View
                style={[
                    styles.inputContainer,
                    { borderColor: getBorderColor() },
                    isFocused && styles.inputFocused,
                ]}
            >
                <TextInput
                    style={[styles.input, style]}
                    placeholderTextColor={colors.textSecondary}
                    secureTextEntry={isPassword && !showPassword}
                    onFocus={(e) => {
                        setIsFocused(true);
                        props.onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setIsFocused(false);
                        props.onBlur?.(e);
                    }}
                    {...props}
                />
                {isPassword && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.eyeIcon}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <MaterialCommunityIcons
                            name={showPassword ? 'eye-off' : 'eye'}
                            size={20}
                            color={colors.textSecondary}
                        />
                    </TouchableOpacity>
                )}
            </View>

            {error ? (
                <Typography variant="caption" color={colors.error} style={styles.helperText}>
                    {error}
                </Typography>
            ) : helperText ? (
                <Typography variant="caption" color={colors.textSecondary} style={styles.helperText}>
                    {helperText}
                </Typography>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    label: {
        marginBottom: spacing.xs,
        fontWeight: '500',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: borderRadius.xl,
        backgroundColor: colors.surface,
        minHeight: 56, // Large tap area
    },
    inputFocused: {
        backgroundColor: colors.primarySoft,
        borderColor: colors.primary,
        borderWidth: 2, // Emphasize focus
    },
    input: {
        flex: 1,
        paddingHorizontal: spacing.md,
        color: colors.textPrimary,
        fontSize: 16,
        height: '100%',
    },
    eyeIcon: {
        padding: spacing.sm,
        marginRight: spacing.xs,
    },
    helperText: {
        marginTop: spacing.xs,
    },
});
