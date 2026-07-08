import BackButton from '@/components/backButton'
import StepHeading from '@/components/stepHeading'
import StepProgressBar from '@/components/stepProgressBar'
import { Colors, Palette } from '@/constants/theme'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

const API_URL = process.env.EXPO_PUBLIC_API_URL

type Term = { key: string; label: string; required: boolean }

const TERMS: Term[] = [
    { key: 'tos', label: '[필수] 이용약관 동의', required: true },
    { key: 'privacy', label: '[필수] 개인정보 처리방침 동의', required: true },
    { key: 'seller', label: '[필수] 입점 판매자 이용약관 동의', required: true },
    { key: 'marketing', label: '[선택] 마케팅 정보 수신 동의', required: false },
]

export default function StoreSignupStep3() {
    const scheme = useColorScheme()
    const router = useRouter()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const params = useLocalSearchParams()
    const { storeName, bizNumber, managerName, email, password } = params

    const [agreed, setAgreed] = useState<Record<string, boolean>>(
        Object.fromEntries(TERMS.map((t) => [t.key, false]))
    )
    const [loading, setLoading] = useState(false)

    const allAgreed = TERMS.every((t) => agreed[t.key])
    const requiredAgreed = TERMS.filter((t) => t.required).every((t) => agreed[t.key])

    const toggleAll = () => {
        const next = !allAgreed
        setAgreed(Object.fromEntries(TERMS.map((t) => [t.key, next])))
    }
    const toggleOne = (key: string) => setAgreed((a) => ({ ...a, [key]: !a[key] }))

    const handleSubmit = async () => {
        if (!requiredAgreed) return
        setLoading(true)
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: storeName,
                    email,
                    password,
                    role: 'STORE',
                }),
            })
            const data = await res.json()
            if (!res.ok) {
                Alert.alert('가입 실패', data.message)
                return
            }
            Alert.alert('가입 완료', '가게 계정이 생성됐어요!', [
                { text: '로그인하기', onPress: () => router.replace('/(auth)/storeLogin' as any) }
            ])
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없습니다')
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={s.safe}>
            <BackButton />
            <StepProgressBar total={3} current={3} />

            <ScrollView style={s.flex} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                <StepHeading step="3/3" stepLabel="약관 동의" title={`거의 다 왔어요!\n약관에 동의해주세요`} />

                <View style={s.terms}>
                    <TouchableOpacity style={s.allAgree} activeOpacity={0.7} onPress={toggleAll}>
                        <View style={[s.checkboxLg, allAgreed ? s.checkboxOn : s.checkboxOff]}>
                            {allAgreed && <Text style={s.checkmark}>✓</Text>}
                        </View>
                        <Text style={s.allAgreeText}>전체 동의합니다</Text>
                    </TouchableOpacity>

                    <View style={s.divider} />

                    {TERMS.map((t) => {
                        const on = agreed[t.key]
                        return (
                            <TouchableOpacity key={t.key} style={s.termRow} activeOpacity={0.7} onPress={() => toggleOne(t.key)}>
                                <View style={[s.checkboxSm, on ? s.checkboxOn : s.checkboxOff]}>
                                    {on && <Text style={s.checkmarkSm}>✓</Text>}
                                </View>
                                <Text style={s.termLabel}>{t.label}</Text>
                                <Text style={s.chevron}>›</Text>
                            </TouchableOpacity>
                        )
                    })}
                </View>

                <View style={s.summary}>
                    <View style={s.summaryRow}>
                        <Text style={s.summaryLabel}>상호명</Text>
                        <Text style={s.summaryValue}>{storeName}</Text>
                    </View>
                    <View style={s.summaryRow}>
                        <Text style={s.summaryLabel}>사업자등록번호</Text>
                        <Text style={s.summaryValue}>{bizNumber}</Text>
                    </View>
                    <View style={s.summaryRow}>
                        <Text style={s.summaryLabel}>담당자</Text>
                        <Text style={s.summaryValue}>{managerName}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={[s.button, !requiredAgreed && s.buttonDisabled]}
                    activeOpacity={0.85}
                    disabled={!requiredAgreed || loading}
                    onPress={handleSubmit}
                >
                    <Text style={s.buttonText}>{loading ? '처리 중...' : '가입 완료하기'}</Text>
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
    scroll: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        flexGrow: 1,
    },
    terms: {
        gap: 11,
        marginTop: 26,
    },
    allAgree: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
        padding: 16,
        backgroundColor: C.field,
        borderRadius: 16,
    },
    allAgreeText: {
        fontSize: 15,
        fontWeight: '700',
        color: C.text,
    },
    divider: {
        height: 1,
        backgroundColor: C.border,
        marginVertical: 2,
        marginHorizontal: 4,
    },
    termRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
        padding: 4,
    },
    termLabel: {
        flex: 1,
        fontSize: 14,
        color: C.label,
        fontWeight: '600',
    },
    chevron: {
        color: C.border,
        fontSize: 16,
    },
    checkboxLg: {
        width: 24,
        height: 24,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSm: {
        width: 22,
        height: 22,
        borderRadius: 7,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxOn: {
        backgroundColor: C.green,
    },
    checkboxOff: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: C.border,
    },
    checkmark: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '900',
    },
    checkmarkSm: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '900',
    },
    summary: {
        backgroundColor: C.field,
        borderRadius: 18,
        padding: 16,
        marginTop: 24,
        gap: 8,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    summaryLabel: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '600',
    },
    summaryValue: {
        fontSize: 13,
        color: C.text,
        fontWeight: '700',
    },
    button: {
        marginTop: 20,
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
    buttonDisabled: {
        opacity: 0.4,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
})
