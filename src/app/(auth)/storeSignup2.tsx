import { Colors, Palette } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'

export default function StoreSignupStep2() {
    const scheme = useColorScheme()
    const router = useRouter()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const params = useLocalSearchParams()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')
    const [managerName, setManagerName] = useState('')
    const [phone, setPhone] = useState('')
    const [showPw, setShowPw] = useState(false)
    const [showPwConfirm, setShowPwConfirm] = useState(false)

    const handleNext = () => {
        if (!email || !password || !passwordConfirm || !managerName || !phone) {
            Alert.alert('알림', '모든 항목을 입력해주세요')
            return
        }
        if (password !== passwordConfirm) {
            Alert.alert('알림', '비밀번호가 일치하지 않습니다')
            return
        }
        if (password.length < 8) {
            Alert.alert('알림', '비밀번호는 8자 이상이어야 합니다')
            return
        }
        router.push({
            pathname: '/(auth)/storeSignup3' as any,
            params: { ...params, email, password, managerName, phone }
        })
    }

    return (
        <View style={s.safe}>
            <View style={s.backRow}>
                <TouchableOpacity style={s.backBtn} activeOpacity={0.7} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color={C.text} />
                </TouchableOpacity>
            </View>

            <View style={s.progressRow}>
                <View style={[s.progressBar, s.progressOn]} />
                <View style={[s.progressBar, s.progressOn]} />
                <View style={[s.progressBar, s.progressOff]} />
            </View>

            <ScrollView style={s.flex} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                <View style={s.heading}>
                    <View style={s.stepRow}>
                        <View style={s.stepBadge}>
                            <Text style={s.stepBadgeText}>2/3</Text>
                        </View>
                        <Text style={s.stepLabel}>계정 정보</Text>
                    </View>
                    <Text style={s.title}>로그인에 사용할{'\n'}계정을 만들어주세요</Text>
                </View>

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
                                placeholder="8자 이상 입력"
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

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>비밀번호 확인</Text>
                        <View style={s.pwRow}>
                            <TextInput
                                style={s.pwInput}
                                placeholder="다시 한 번 입력"
                                placeholderTextColor={C.placeholder}
                                secureTextEntry={!showPwConfirm}
                                value={passwordConfirm}
                                onChangeText={setPasswordConfirm}
                            />
                            <TouchableOpacity onPress={() => setShowPwConfirm((v) => !v)}>
                                <Text style={s.pwToggle}>{showPwConfirm ? '숨기기' : '보기'}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>담당자 이름</Text>
                        <TextInput
                            style={s.input}
                            placeholder="홍길동"
                            placeholderTextColor={C.placeholder}
                            value={managerName}
                            onChangeText={setManagerName}
                        />
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>연락처</Text>
                        <TextInput
                            style={s.input}
                            placeholder="010-1234-5678"
                            placeholderTextColor={C.placeholder}
                            keyboardType="phone-pad"
                            value={phone}
                            onChangeText={setPhone}
                        />
                    </View>
                </View>

                <TouchableOpacity style={s.button} activeOpacity={0.85} onPress={handleNext}>
                    <Text style={s.buttonText}>다음</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    flex: {
        flex: 1,
    },
    backRow: {
        paddingHorizontal: 24,
        paddingTop: 60,
    },
    backBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: C.field,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressRow: {
        flexDirection: 'row',
        gap: 7,
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    progressBar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
    },
    progressOn: {
        backgroundColor: C.green,
    },
    progressOff: {
        backgroundColor: C.border,
    },
    scroll: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    heading: {
        marginTop: 24,
        gap: 8,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    stepBadge: {
        backgroundColor: C.field,
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 8,
    },
    stepBadgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: C.green,
    },
    stepLabel: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '600',
    },
    title: {
        fontSize: 25,
        fontWeight: '800',
        letterSpacing: -0.6,
        color: C.text,
        lineHeight: 32,
    },
    form: {
        gap: 13,
        marginTop: 24,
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
        paddingVertical: 15,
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
        paddingVertical: 15,
        fontSize: 15,
        color: C.text,
    },
    pwToggle: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '500',
    },
    button: {
        marginTop: 26,
        backgroundColor: C.green,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: C.green,
        shadowOpacity: 0.3,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 12 },
        elevation: 6,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
})
