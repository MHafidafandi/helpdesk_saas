export type Appearance = 'light';

export type UseAppearanceReturn = {
    readonly appearance: Appearance;
    readonly updateAppearance: (mode: Appearance) => void;
};

export function initializeTheme(): void {
    if (typeof document === 'undefined') return;
    // Dark mode removed — always light
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
}

export function useAppearance(): UseAppearanceReturn {
    const updateAppearance = (_mode: Appearance): void => {
        // no-op: dark mode removed
    };

    return { appearance: 'light', updateAppearance } as const;
}
