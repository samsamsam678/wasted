import Button from '@/components/ui/button'
import { Colors, Palette } from '@/constants/theme'
import { saveAuth } from '@/lib/auth'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export default function LoginPage() {
    const scheme = useColorScheme()
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('알림', '이메일과 비밀번호를 입력해주세요')
            return
        }
        setLoading(true)
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            })
            const data = await res.json()
            console.log('로그인 응답:', data)
            if (!res.ok) {
                Alert.alert('로그인 실패', data.message)
                return
            }
            await saveAuth(data.token, data.role, data.name, data.email)
            router.replace('/(user)/' as any)
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없습니다')
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={s.container}>
            <Image source={require('@/assets/logo.png')} style={s.logo} />
            <Text style={s.title}>wasted
                <Text style={s.dot}>.</Text>
            </Text>
            <Text style={s.subtitle}>마감 전, 음식을 더 합리적인 가격에</Text>

            <TextInput style={s.input}
                placeholder="이메일" placeholderTextColor={C.placeholder}
                value={email} onChangeText={setEmail}
                keyboardType="email-address" autoCapitalize="none"
            />

            <View style={s.passwordShow}>
                <TextInput style={s.passwordInput} placeholder='비밀번호' value={password}
                    onChangeText={setPassword} secureTextEntry={!showPassword}
                    placeholderTextColor={C.placeholder}
                />
                <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPassword(!showPassword)}>
                    <Text style={s.showBtn}>{showPassword ? '숨기기' : '보기'}</Text>
                </TouchableOpacity>
            </View>

            <Button label={loading ? '로그인 중...' : '로그인'} onPress={handleLogin} C={C} />

            <TouchableOpacity onPress={() => router.push('/(auth)/userSignup')}>
                <Text style={s.account}>계정이 없으신가요?
                    <Text style={s.link}>회원가입</Text>
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(auth)/storeLogin')}>
                <Text style={s.storeLink}>가게 주인이신가요?</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: C.bg,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    logo: {
        width: 150,
        height: 150,
        alignSelf: 'center',
        marginBottom: 12,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: C.title,
        textAlign: 'center',
    },
    dot: {
        fontSize: 36,
        fontWeight: 'bold',
        color: C.accent,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 19,
        color: C.muted,
        textAlign: 'center',
        marginBottom: 32,
    },
    input: {
        borderWidth: 1,
        borderColor: C.border,
        borderRadius: 10,
        padding: 14,
        marginBottom: 12,
        fontSize: 16,
        color: C.text,
        backgroundColor: C.bg,
    },
    passwordShow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: C.border,
        borderRadius: 10,
        marginBottom: 12,
        backgroundColor: C.bg,
    },
    passwordInput: {
        flex: 1,
        padding: 14,
        fontSize: 16,
        color: C.text,
    },
    eyeBtn: {
        paddingHorizontal: 14,
        justifyContent: 'center',
    },
    showBtn: {
        color: C.muted,
        fontSize: 14,
    },
    button: {
        backgroundColor: C.green,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    account: {
        textAlign: 'center',
        marginTop: 20,
        color: C.muted,
    },
    link: {
        textAlign: 'center',
        marginTop: 20,
        color: C.accent,
    },
    storeLink: {
        textAlign: 'center',
        marginTop: 12,
        color: C.green,
        fontSize: 13,
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
})
