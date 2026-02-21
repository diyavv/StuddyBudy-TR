import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { colors, borderRadius, spacing, shadows } from '../../theme';

interface ChatBubbleProps {
    message: string;
    isUser: boolean;
    timestamp?: string;
    isTyping?: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isUser, timestamp, isTyping }) => {
    return (
        <View style={[styles.container, isUser ? styles.userContainer : styles.systemContainer]}>
            <View style={[
                styles.bubble,
                isUser ? styles.userBubble : styles.systemBubble,
                isUser ? styles.userBubbleCorners : styles.systemBubbleCorners
            ]}>
                {isTyping ? (
                    <Typography variant="body" color={colors.textSecondary} style={{ fontStyle: 'italic' }}>
                        Yazıyor...
                    </Typography>
                ) : (
                    <Typography variant="body" color={colors.textPrimary}>
                        {message}
                    </Typography>
                )}

                {timestamp && !isTyping && (
                    <Typography
                        variant="caption"
                        color={colors.textSecondary}
                        style={styles.timestamp}
                    >
                        {timestamp}
                    </Typography>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        marginBottom: spacing.lg, // Comfortable vertical spacing
        paddingHorizontal: spacing.lg,
    },
    userContainer: {
        justifyContent: 'flex-end',
    },
    systemContainer: {
        justifyContent: 'flex-start',
    },
    bubble: {
        maxWidth: '80%', // Readable text width
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
    },
    userBubble: {
        backgroundColor: colors.primarySoft, // Light purple background
    },
    systemBubble: {
        backgroundColor: colors.surface, // White card
        borderWidth: 1, // Thin border
        borderColor: colors.border,
    },
    userBubbleCorners: {
        borderRadius: borderRadius.xxl, // Rounded corners large
        borderBottomRightRadius: borderRadius.sm,
    },
    systemBubbleCorners: {
        borderRadius: borderRadius.xxl, // Rounded corners large
        borderTopLeftRadius: borderRadius.sm,
    },
    timestamp: {
        alignSelf: 'flex-end',
        marginTop: spacing.xs,
        fontSize: 10,
    }
});
