export {};

declare global {
    interface Window {
        auth: {
            saveToken: (token: string | undefined) => Promise<boolean>;
            getToken: () => Promise<string | null>;
            saveAccess: (token: string | undefined) => null;
            getAccess: () => string;
        };
    }
}