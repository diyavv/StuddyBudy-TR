import React from 'react';
import {
    View,
    SafeAreaView,
    ScrollView,
    RefreshControl,
    StyleSheet,
    ViewStyle,
    StyleProp,
    Platform,
} from 'react-native';
import { colors } from '../../theme';

interface ScreenProps {
    children: React.ReactNode;
    scrollable?: boolean;
    onRefresh?: () => void;
    isRefreshing?: boolean;
    safeArea?: boolean;
    style?: StyleProp<ViewStyle>;
    contentContainerStyle?: StyleProp<ViewStyle>;
}

export const Screen: React.FC<ScreenProps> = ({
    children,
    scrollable = false,
    onRefresh,
    isRefreshing = false,
    safeArea = true,
    style,
    contentContainerStyle,
}) => {
    const Wrapper = safeArea ? SafeAreaView : View;

    const content = scrollable ? (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
            refreshControl={
                onRefresh ? (
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={onRefresh}
                        tintColor={colors.primary}
                        colors={[colors.primary]}
                    />
                ) : undefined
            }
        >
            {children}
        </ScrollView>
    ) : (
        <View style={[styles.staticContent, contentContainerStyle]}>{children}</View>
    );

    return (
        <Wrapper style={[styles.container, style]}>
            {content}
        </Wrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: Platform.OS === 'android' ? 24 : 0,
    },
    scrollContent: {
        flexGrow: 1,
    },
    staticContent: {
        flex: 1,
    },
});
