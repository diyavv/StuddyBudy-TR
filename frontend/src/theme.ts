// StuddyBudy TR — Design System
export const BRAND = 'StuddyBudy TR';

export const colors = {
    primary: '#8B5CF6', // Accent purple
    primarySoft: '#F3E8FF', // Light purple
    background: '#FFFFFF', // Mostly white interface
    surface: '#FFFFFF',
    border: '#E2E8F0', // Thin border
    textPrimary: '#1E293B', // Calm contrast reading
    textSecondary: '#64748B',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    xxxl: 48,
};

export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
};

export const shadows = {
    sm: {
        shadowColor: '#334155',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 1,
    },
    md: {
        shadowColor: '#334155',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    lg: {
        shadowColor: '#334155',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 5,
    },
};

export const typography = {
    h1: { fontSize: 32, fontWeight: '700' as const, color: colors.textPrimary },
    h2: { fontSize: 24, fontWeight: '700' as const, color: colors.textPrimary },
    h3: { fontSize: 20, fontWeight: '600' as const, color: colors.textPrimary },
    subtitle: { fontSize: 16, fontWeight: '500' as const, color: colors.textSecondary },
    body: { fontSize: 16, fontWeight: '400' as const, color: colors.textPrimary },
    bodySmall: { fontSize: 14, fontWeight: '400' as const, color: colors.textSecondary },
    caption: { fontSize: 12, fontWeight: '400' as const, color: colors.textSecondary },
    button: { fontSize: 16, fontWeight: '600' as const },
};

export const gradients = {
    primary: ['#4f46e5', '#7c3aed'] as const,
    primarySoft: ['#4f46e5', '#6366f1', '#7c3aed'] as const,
    accent: ['#06b6d4', '#6366f1'] as const,
    button: ['#6366f1', '#8b5cf6', '#a855f7'] as const,
    success: ['#10b981', '#059669'] as const,
};


