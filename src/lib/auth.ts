import * as SecureStore from 'expo-secure-store'
import { Platform } from 'react-native'

const TOKEN_KEY = 'auth_token'
const ROLE_KEY = 'auth_role'
const NAME_KEY = 'auth_name'
const EMAIL_KEY = 'auth_email'

async function setItem(key: string, value: string) {
    if (Platform.OS === 'web') {
        localStorage.setItem(key, value)
    } else {
        await SecureStore.setItemAsync(key, value)
    }
}

async function getItem(key: string): Promise<string | null> {
    if (Platform.OS === 'web') {
        return localStorage.getItem(key)
    }
    return await SecureStore.getItemAsync(key)
}

async function removeItem(key: string) {
    if (Platform.OS === 'web') {
        localStorage.removeItem(key)
    } else {
        await SecureStore.deleteItemAsync(key)
    }
}

export async function saveAuth(token: string, role: string, name: string, email: string) {
    await setItem(TOKEN_KEY, token)
    await setItem(ROLE_KEY, role)
    await setItem(NAME_KEY, name)
    await setItem(EMAIL_KEY, email)
}

export async function getToken() {
    return await getItem(TOKEN_KEY)
}

export async function getRole() {
    return await getItem(ROLE_KEY)
}

export async function getName() {
    return await getItem(NAME_KEY)
}

export async function getEmail() {
    return await getItem(EMAIL_KEY)
}

export async function clearAuth() {
    await removeItem(TOKEN_KEY)
    await removeItem(ROLE_KEY)
    await removeItem(NAME_KEY)
    await removeItem(EMAIL_KEY)
}
