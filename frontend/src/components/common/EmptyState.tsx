import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Typography } from './Typography';
import { Button } from './Button';
import { colors, spacing } from '../../theme';

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
    style?: StyleProp<ViewStyle>;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    icon,
    title,
    description,
    actionLabel,
    onAction,
    style,
}) => {
    return (
        <View style={[styles.container, style]}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}

            <Typography variant="h3" align="center" style={styles.title}>
                {title}
            </Typography>

            {description && (
                <Typography variant="body" align="center" color={colors.textSecondary} style={styles.description}>
                    {description}
                </Typography>
            )}

            {actionLabel && onAction && (
                <Button
                    label={actionLabel}
                    onPress={onAction}
                    variant="outline"
                    style={styles.actionButton}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl,
    },
    iconContainer: {
        marginBottom: spacing.md,
        opacity: 0.8,
    },
    title: {
        marginBottom: spacing.xs,
    },
    description: {
        marginBottom: spacing.xl,
        maxWidth: '80%',
    },
    actionButton: {
        minWidth: 150,
    },
});
