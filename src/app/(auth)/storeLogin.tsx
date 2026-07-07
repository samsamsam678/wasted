import { Colors, Palette } from '@/constants/theme'
import { saveAuth } from '@/lib/auth'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export default function StoreLoginPage() {
    const scheme = useColorScheme()
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPw, setShowPw] = useState(false)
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
            if (!res.ok) {
                Alert.alert('로그인 실패', data.message)
                return
            }
            if (data.role !== 'STORE') {
                Alert.alert('접근 불가', '가게 계정으로만 로그인할 수 있어요')
                return
            }
            await saveAuth(data.token, data.role, data.name, data.email)
            router.replace('/(store)/' as any)
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없습니다')
        } finally {
            setLoading(false)
        }
    }

    return (
        <KeyboardAvoidingView
            style={s.safe}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={s.container}>
                <View style={s.spacerTop} />

                <View style={s.brand}>
                    <Image source={require('@/assets/logo.png')} style={s.logo} />


                    <View style={s.brandText}>
                        <View style={s.wordmarkRow}>
                            <Text style={s.wordmark}>wasted
                                <Text style={s.dot}>.</Text></Text>
                            <View style={s.ownerBadge}>
                                <Text style={s.ownerBadgeText}>사장님</Text>
                            </View>
                        </View>
                        <Text style={s.tagline}>마감 재고를 등록하고, 새로운 손님을 만나보세요</Text>
                    </View>
                </View>

                <View style={s.spacerMid} />

                <View style={s.form}>
                    <View style={s.fieldGroup}>
                        <Text style={s.label}>사업자 이메일</Text>
                        <TextInput
                            style={s.input}
                            placeholder="owner@wasted.kr"
                            placeholderTextColor={C.placeholder}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>비밀번호</Text>
                        <View style={s.pwRow}>
                            <TextInput
                                style={s.pwInput}
                                placeholder="••••••••"
                                placeholderTextColor={C.placeholder}
                                secureTextEntry={!showPw}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPw((v) => !v)}>
                                <Text style={s.pwToggle}>{showPw ? '숨기기' : '보기'}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={s.button} activeOpacity={0.85} onPress={handleLogin}>
                    <Text style={s.buttonText}>{loading ? '로그인 중...' : '사장님으로 로그인'}</Text>
                </TouchableOpacity>

                <View style={s.dividerRow}>
                    <View style={s.dividerLine} />
                    <Text style={s.dividerText}>또는</Text>
                    <View style={s.dividerLine} />
                </View>

                <TouchableOpacity
                    style={s.switchBox}
                    activeOpacity={0.7}
                    onPress={() => router.back()}
                >
                    <Text style={s.switchText}>손님으로 이용하시나요?</Text>
                    <Text style={s.switchLink}>고객 앱으로</Text>
                </TouchableOpacity>

                <View style={s.flexSpacer} />

                <View style={s.signup}>
                    <Text style={s.signupText}>아직 입점하지 않으셨나요? </Text>
                    <TouchableOpacity onPress={() => router.push('/(auth)/storeSignup' as any)}>
                        <Text style={s.signupLink}>가게 등록 신청</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    container: {
        flex: 1,
        paddingHorizontal: 30,
    },
    spacerTop: {
        flex: 0.8,
    },
    spacerMid: {
        flex: 0.7,
    },
    brand: {
        alignItems: 'center',
        gap: 6,
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    dot: {
        fontSize: 36,
        fontWeight: 'bold',
        color: C.accent,
        textAlign: 'center',
    },
    brandText: {
        alignItems: 'center',
        gap: 7,
    },
    wordmarkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    wordmark: {
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.8,
        color: C.text,
    },
    ownerBadge: {
        backgroundColor: C.field,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 9,
    },
    ownerBadgeText: {
        fontSize: 15,
        fontWeight: '700',
        color: C.green,
    },
    tagline: {
        fontSize: 14,
        color: C.muted,
        fontWeight: '500',
        textAlign: 'center',
    },
    form: {
        gap: 14,
    },
    fieldGroup: {
        gap: 7,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: C.label,
        paddingLeft: 4,
    },
    input: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 18,
        fontSize: 15,
        color: C.text,
    },
    pwRow: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 16,
        paddingHorizontal: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    pwInput: {
        flex: 1,
        paddingVertical: 16,
        fontSize: 15,
        color: C.text,
    },
    pwToggle: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '500',
    },
    button: {
        marginTop: 22,
        backgroundColor: C.text,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: C.text,
        shadowOpacity: 0.24,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 12 },
        elevation: 6,
    },
    buttonText: {
        color: C.bg,
        fontSize: 16,
        fontWeight: '700',
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginTop: 22,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: C.border,
    },
    dividerText: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    switchBox: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 14,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 16,
    },
    switchText: {
        fontSize: 14,
        color: C.label,
        fontWeight: '600',
    },
    switchLink: {
        fontSize: 14,
        color: C.green,
        fontWeight: '700',
    },
    flexSpacer: {
        flex: 1,
    },
    signup: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 36,
    },
    signupText: {
        fontSize: 14,
        color: C.muted,
    },
    signupLink: {
        fontSize: 14,
        color: C.accent,
        fontWeight: '700',
    },
})
