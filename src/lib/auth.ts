import * as SecureStore from 'expo-secure-store'

const TOKEN_KEY = 'auth_token'
const ROLE_KEY = 'auth_role'
const NAME_KEY = 'auth_name'
const EMAIL_KEY = 'auth_email'

export async function saveAuth(token: string, role: string, name: string, email: string) {
    await SecureStore.setItemAsync(TOKEN_KEY, token)
    await SecureStore.setItemAsync(ROLE_KEY, role)
    await SecureStore.setItemAsync(NAME_KEY, name)
    await SecureStore.setItemAsync(EMAIL_KEY, email)
}

export async function getToken() {
    return await SecureStore.getItemAsync(TOKEN_KEY)
}

export async function getRole() {
    return await SecureStore.getItemAsync(ROLE_KEY)
}

export async function getName() {
    return await SecureStore.getItemAsync(NAME_KEY)
}

export async function getEmail() {
    return await SecureStore.getItemAsync(EMAIL_KEY)
}

export async function clearAuth() {
    await SecureStore.deleteItemAsync(TOKEN_KEY)
    await SecureStore.deleteItemAsync(ROLE_KEY)
    await SecureStore.deleteItemAsync(NAME_KEY)
    await SecureStore.deleteItemAsync(EMAIL_KEY)
}
