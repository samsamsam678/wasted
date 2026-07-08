import BackButton from '@/components/backButton'
import FormField from '@/components/formField'
import StepHeading from '@/components/stepHeading'
import StepProgressBar from '@/components/stepProgressBar'
import { Colors, Palette } from '@/constants/theme'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'

const CATEGORIES = ['베이커리', '카페', '한식', '샐러드', '마트', '기타']

export default function StoreSignupStep1() {
    const scheme = useColorScheme()
    const router = useRouter()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const [storeName, setStoreName] = useState('')
    const [bizNumber, setBizNumber] = useState('')
    const [bizVerified, setBizVerified] = useState(false)
    const [category, setCategory] = useState('베이커리')
    const [address, setAddress] = useState('')

    const verifyBizNumber = () => {
        const digits = bizNumber.replace(/-/g, '')
        if (!/^\d{10}$/.test(digits)) {
            Alert.alert('형식 오류', '사업자등록번호는 10자리 숫자여야 해요\n예: 123-45-67890')
            return
        }
        setBizVerified(true)
        Alert.alert('인증 완료', '사업자등록번호 형식이 확인되었어요')
    }

    return (
        <View style={s.safe}>
            <BackButton />
            <StepProgressBar total={3} current={1} />

            <ScrollView style={s.flex} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                <StepHeading step="1/3" stepLabel="사업자 정보" title={`사장님, 반가워요!\n가게 정보를 알려주세요`} />

                <View style={s.form}>
                    <FormField label="상호명" value={storeName} onChangeText={setStoreName} placeholder="상호명" />

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>사업자등록번호</Text>
                        <View style={s.inlineRow}>
                            <TextInput
                                style={[s.input, s.flex]}
                                placeholder="123-45-67890"
                                placeholderTextColor={C.placeholder}
                                keyboardType="number-pad"
                                value={bizNumber}
                                onChangeText={setBizNumber}
                            />
                            <TouchableOpacity
                                style={[s.verifyBtn, bizVerified && s.verifyBtnDone]}
                                activeOpacity={0.8}
                                onPress={verifyBizNumber}
                            >
                                <Text style={s.verifyText}>{bizVerified ? '완료 ✓' : '인증'}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>업종</Text>
                        <View style={s.chipRow}>
                            {CATEGORIES.map((cat) => {
                                const on = cat === category
                                return (
                                    <TouchableOpacity
                                        key={cat}
                                        activeOpacity={0.8}
                                        onPress={() => setCategory(cat)}
                                        style={[s.chip, on ? s.chipOn : s.chipOff]}
                                    >
                                        <Text style={[s.chipText, on ? s.chipTextOn : s.chipTextOff]}>{cat}</Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </View>
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>가게 주소</Text>
                        <View style={s.inlineRow}>
                            <TextInput
                                style={[s.input, s.flex]}
                                placeholder="도로명 주소 검색"
                                placeholderTextColor={C.placeholder}
                                value={address}
                                onChangeText={setAddress}
                            />
                            <TouchableOpacity style={s.searchBtn} activeOpacity={0.8}>
                                <Text style={s.searchText}>검색</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={s.button}
                    activeOpacity={0.85}
                    onPress={() => {
                        if (!storeName.trim()) return Alert.alert('입력 오류', '상호명을 입력해주세요')
                        if (!bizVerified) return Alert.alert('인증 필요', '사업자등록번호 인증을 완료해주세요')
                        if (!address.trim()) return Alert.alert('입력 오류', '가게 주소를 입력해주세요')
                        router.push({
                            pathname: '/(auth)/storeSignup2' as any,
                            params: { storeName, bizNumber, category, address }
                        })
                    }}
                >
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
    inlineRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    verifyBtn: {
        backgroundColor: C.text,
        borderRadius: 14,
        paddingVertical: 15,
        paddingHorizontal: 16,
    },
    verifyBtnDone: {
        backgroundColor: C.green,
    },
    verifyText: {
        fontSize: 13,
        fontWeight: '700',
        color: C.bg,
    },
    searchBtn: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 14,
        paddingVertical: 15,
        paddingHorizontal: 16,
    },
    searchText: {
        fontSize: 13,
        fontWeight: '700',
        color: C.label,
    },
    chipRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
    },
    chipOn: {
        backgroundColor: C.green,
    },
    chipOff: {
        backgroundColor: C.field,
    },
    chipText: {
        fontSize: 13,
        fontWeight: '600',
    },
    chipTextOn: {
        color: '#fff',
        fontWeight: '700',
    },
    chipTextOff: {
        color: C.label,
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
