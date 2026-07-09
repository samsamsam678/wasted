import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

const OK_BG = { light: '#EAF3E1', dark: '#22301A' }
const OK_BORDER = { light: '#C9E0B4', dark: '#3A4E28' }
const OK_FG = { light: '#3c7a22', dark: '#8FCF6A' }

export default function AddProductScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const isDark = scheme === 'dark'
    const s = styles(C)
    const router = useRouter()
    const insets = useSafeAreaInsets()

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [originPrice, setOriginPrice] = useState('')
    const [salePrice, setSalePrice] = useState('')
    const [stock, setStock] = useState(5)
    const [pickupStart, setPickupStart] = useState('20:30')
    const [pickupEnd, setPickupEnd] = useState('21:30')
    const [imageUri, setImageUri] = useState<string | null>(null)
    const [imageBase64, setImageBase64] = useState<string | null>(null)

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
            base64: true,
        })
        if (!result.canceled) setImageUri(result.assets[0].uri)
        if (!result.canceled && result.assets[0].base64) {
            setImageBase64(result.assets[0].base64)
        }
    }

    const handleSubmit = async () => {
        const origin = Number(originPrice.replace(/[^0-9]/g, ''))
        const sale = Number(salePrice.replace(/[^0-9]/g, ''))
        if (!name || !origin || !sale) {
            Alert.alert('알림', '상품명, 정가, 판매가를 입력해주세요')
            return
        }
        const [endHour, endMin] = pickupEnd.split(':').map(Number)
        const expiresAt = new Date()
        expiresAt.setHours(endHour, endMin, 0, 0)
        if (expiresAt <= new Date()) expiresAt.setDate(expiresAt.getDate() + 1)

        try {
            const token = await getToken()
            let uploadedImageUrl: string | undefined
            if (imageBase64) {
                const upRes = await fetch(`${API_URL}/upload`, {
                    method: 'POST',
                    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                    body: JSON.stringify({ image: imageBase64, mimeType: 'image/jpeg' }),
                })
                const upData = await upRes.json()
                if (upRes.ok && upData.path) {
                    const base = API_URL?.replace('/api', '') ?? 'http://10.0.2.2:3000'
                    uploadedImageUrl = `${base}${upData.path}`
                } else {
                    Alert.alert('업로드 오류', JSON.stringify(upData))
                    return
                }
            }
            const res = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    description,
                    originalPrice: origin,
                    discountPrice: sale,
                    stock,
                    expiresAt: expiresAt.toISOString(),
                    imageUrl: uploadedImageUrl,
                }),
            })
            if (!res.ok) {
                const data = await res.json()
                Alert.alert('오류', data.message ?? '등록에 실패했어요')
                return
            }
            router.back()
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없어요')
        }
    }

    const discountRate = (() => {
        const origin = Number(originPrice.replace(/[^0-9]/g, ''))
        const sale = Number(salePrice.replace(/[^0-9]/g, ''))
        if (!origin || !sale || sale > origin) return null
        return Math.round((1 - sale / origin) * 100)
    })()

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <TouchableOpacity style={s.backBtn} activeOpacity={0.7} onPress={() => router.back()}>
                    <Text style={s.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={s.title}>상품 등록</Text>
            </View>

            <ScrollView style={{ flex: 1 }} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                <TouchableOpacity style={s.photoUpload} activeOpacity={0.8} onPress={pickImage}>
                    {imageUri ? (
                        <Image source={{ uri: imageUri }} style={s.photoPreview} />
                    ) : (
                        <>
                            <Text style={s.photoIcon}>📷</Text>
                            <Text style={s.photoText}>상품 사진 추가</Text>
                        </>
                    )}
                </TouchableOpacity>

                <View style={s.form}>
                    <View style={s.fieldGroup}>
                        <Text style={s.label}>상품명</Text>
                        <TextInput
                            style={s.input}
                            placeholder="모둠 빵 세트"
                            placeholderTextColor={C.placeholder}
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>상품 설명</Text>
                        <TextInput
                            style={[s.input, s.textarea]}
                            placeholder="어떤 메뉴가 들어있는지 알려주세요"
                            placeholderTextColor={C.placeholder}
                            multiline
                            value={description}
                            onChangeText={setDescription}
                        />
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>정가</Text>
                        <TextInput
                            style={s.input}
                            placeholder="13,000"
                            placeholderTextColor={C.placeholder}
                            keyboardType="number-pad"
                            value={originPrice}
                            onChangeText={setOriginPrice}
                        />
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>판매가</Text>
                        <TextInput
                            style={[s.input, {
                                backgroundColor: OK_BG[isDark ? 'dark' : 'light'],
                                borderColor: OK_BORDER[isDark ? 'dark' : 'light'],
                                color: OK_FG[isDark ? 'dark' : 'light'],
                                fontWeight: '700',
                            }]}
                            placeholder="5,900"
                            placeholderTextColor={OK_FG[isDark ? 'dark' : 'light']}
                            keyboardType="number-pad"
                            value={salePrice}
                            onChangeText={setSalePrice}
                        />
                    </View>

                    <View style={s.discountRow}>
                        <Text style={s.discountLabel}>할인율</Text>
                        <Text style={[s.discountValue, { backgroundColor: OK_BG[isDark ? 'dark' : 'light'] }]}>
                            {discountRate !== null ? `-${discountRate}%` : '-'}
                        </Text>
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>재고 수량</Text>
                        <View style={s.stepper}>
                            <TouchableOpacity
                                style={s.stepperBtn}
                                activeOpacity={0.7}
                                onPress={() => setStock((v) => Math.max(0, v - 1))}
                            >
                                <Text style={s.stepperBtnText}>–</Text>
                            </TouchableOpacity>
                            <Text style={s.stepperValue}>{stock}개</Text>
                            <TouchableOpacity
                                style={s.stepperBtn}
                                activeOpacity={0.7}
                                onPress={() => setStock((v) => v + 1)}
                            >
                                <Text style={s.stepperBtnText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={s.fieldGroup}>
                        <Text style={s.label}>픽업 가능 시간</Text>
                        <View style={s.timeRow}>
                            <TouchableOpacity style={s.timeBox} activeOpacity={0.7}>
                                <Text style={s.timeText}>{pickupStart}</Text>
                            </TouchableOpacity>
                            <Text style={s.timeDash}>–</Text>
                            <TouchableOpacity style={s.timeBox} activeOpacity={0.7}>
                                <Text style={s.timeText}>{pickupEnd}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={s.submitBtn} activeOpacity={0.85} onPress={handleSubmit}>
                    <Text style={s.submitText}>등록 완료</Text>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 22,
        paddingTop: 6,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: C.field,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 26,
        color: C.label,
        lineHeight: 28,
        marginTop: -2,
    },
    title: {
        fontSize: 19,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
    },
    scroll: {
        paddingHorizontal: 30,
        paddingBottom: 24,
    },
    photoUpload: {
        marginTop: 18,
        height: 150,
        borderRadius: 20,
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: '#C9D6BA',
        backgroundColor: C.field,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    photoIcon: {
        fontSize: 28,
    },
    photoText: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '600',
    },
    photoPreview: {
        width: '100%',
        height: 150,
        borderRadius: 20,
    },
    form: {
        gap: 13,
        marginTop: 22,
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
    textarea: {
        height: 78,
        textAlignVertical: 'top',
    },
    discountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 4,
    },
    discountLabel: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    discountValue: {
        fontSize: 13,
        color: C.green,
        fontWeight: '800',
        paddingHorizontal: 9,
        paddingVertical: 3,
        borderRadius: 8,
    },
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 16,
        padding: 6,
    },
    stepperBtn: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.bg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepperBtnText: {
        fontSize: 18,
        fontWeight: '700',
        color: C.label,
    },
    stepperValue: {
        fontSize: 16,
        fontWeight: '800',
        color: C.text,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    timeBox: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 14,
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 14,
    },
    timeText: {
        fontSize: 15,
        fontWeight: '700',
        color: C.text,
    },
    timeDash: {
        color: C.placeholder,
        fontWeight: '700',
    },
    submitBtn: {
        marginTop: 24,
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
    submitText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
})
