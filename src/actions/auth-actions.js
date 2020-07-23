export const RESTORE_TOKEN = 'RESTORE_TOKEN';
export const SIGN_IN = 'SIGN_IN';
export const SIGN_OUT = 'SIGN_OUT';
export const NEW_ACCOUNT = 'NEW_ACCOUNT';

export function signUp() {
    return { type: NEW_ACCOUNT };
}

export function signIn() {
    return { type: SIGN_IN };
}

export function signOut() {
    return { type: SIGN_OUT };
}

export function restoreToken(userToken) {
    return { type: RESTORE_TOKEN, token: userToken };
}