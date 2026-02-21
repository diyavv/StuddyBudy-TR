import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, shadows } from '../../theme';

interface ChatInputProps {
    onSend: (text: string) => void;
    onAttach?: () => void;
    isSending?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, onAttach, isSending }) => {
    const [text, setText] = useState('');

    const handleSend = () => {
        if (text.trim() && !isSending) {
            onSend(text.trim());
            setText('');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            <View style={styles.container}>
                {onAttach && (
                    <TouchableOpacity style={styles.attachButton} onPress={onAttach}>
                        <MaterialCommunityIcons name="paperclip" size={24} color={colors.textSecondary} />
                    </TouchableOpacity>
                )}

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Bir mesaj yazın..."
                        placeholderTextColor={colors.textSecondary}
                        value={text}
                        onChangeText={setText}
                        multiline
                        maxLength={500}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.sendButton, (!text.trim() || isSending) && styles.sendButtonDisabled]}
                    onPress={handleSend}
                    disabled={!text.trim() || isSending}
                >
                    {isSending ? (
                        <ActivityIndicator size="small" color={colors.surface} />
                    ) : (
                        <MaterialCommunityIcons name="send" size={20} color={colors.surface} />
                    )}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    attachButton: {
        padding: spacing.sm,
        marginRight: spacing.xs,
        marginBottom: spacing.xs,
    },
    inputContainer: {
        flex: 1,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.xxl,
        borderWidth: 1,
        borderColor: colors.border,
        minHeight: 48,
        maxHeight: 120,
        justifyContent: 'center',
        paddingHorizontal: spacing.lg,
        paddingVertical: Platform.OS === 'ios' ? spacing.md : spacing.sm,
    },
    input: {
        fontSize: 16,
        color: colors.textPrimary,
        maxHeight: 100,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: spacing.md,
        marginBottom: 2,
        ...shadows.sm,
    },
    sendButtonDisabled: {
        backgroundColor: colors.textSecondary,
        opacity: 0.5,
    }
});
