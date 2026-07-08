import BackButton from '@/components/backButton'
import FormField from '@/components/formField'
import PasswordInput from '@/components/passwordInput'
import StepHeading from '@/components/stepHeading'
import StepProgressBar from '@/components/stepProgressBar'
import { Colors, Palette } from '@/constants/theme'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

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
            <BackButton />
            <StepProgressBar total={3} current={2} />

            <ScrollView style={s.flex} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                <StepHeading step="2/3" stepLabel="계정 정보" title={`로그인에 사용할\n계정을 만들어주세요`} />

                <View style={s.form}>
                    <FormField label="사업자 이메일" value={email} onChangeText={setEmail} placeholder="owner@wasted.kr" keyboardType="email-address" autoCapitalize="none" />
                    <PasswordInput label="비밀번호" value={password} onChangeText={setPassword} placeholder="8자 이상 입력" />
                    <PasswordInput label="비밀번호 확인" value={passwordConfirm} onChangeText={setPasswordConfirm} placeholder="다시 한 번 입력" />
                    <FormField label="담당자 이름" value={managerName} onChangeText={setManagerName} placeholder="홍길동" />
                    <FormField label="연락처" value={phone} onChangeText={setPhone} placeholder="010-1234-5678" keyboardType="phone-pad" />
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
    scroll: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    form: {
        gap: 13,
        marginTop: 24,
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
