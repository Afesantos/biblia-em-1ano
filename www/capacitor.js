// Capacitor bridge stub para navegadores desktop
if (typeof window !== 'undefined' && !window.Capacitor) {
    window.Capacitor = {
        isNativePlatform: () => false,
        getPlatform: () => 'web',
        isPluginAvailable: () => false,
        Plugins: {}
    };
}
