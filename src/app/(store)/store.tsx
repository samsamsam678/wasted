import MenuRow from '@/components/menuRow'
import { Colors, Palette } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { clearAuth, getToken } from '@/lib/auth'
import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import * as Location from 'expo-location'
import * as ImagePicker from 'expo-image-picker'
import { Alert, Image, Modal, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export default function StoreMyPageScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const router = useRouter()
    const insets = useSafeAreaInsets()

    const [tempClosed, setTempClosed] = useState(false)
    const [storeName, setStoreName] = useState('')
    const [storeAddress, setStoreAddress] = useState('')
    const [storePhone, setStorePhone] = useState('')
    const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
    const [storeImage, setStoreImage] = useState<string | null>(null)

    const [editVisible, setEditVisible] = useState(false)
    const [editName, setEditName] = useState('')
    const [editAddress, setEditAddress] = useState('')
    const [editPhone, setEditPhone] = useState('')
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        getToken().then((token) => {
            fetch(`${API_URL}/stores/my`, {
                headers: { Authorization: `Bearer ${token}` },
            })
                .then((r) => r.json())
                .then((data) => {
                    setStoreName(data.name ?? '')
                    setStoreAddress(data.address ?? '')
                    setStorePhone(data.phone ?? '')
                    if (data.lat && data.lng) setCoords({ lat: data.lat, lng: data.lng })
                    if (data.imageUrl) setStoreImage(data.imageUrl)
                    setTempClosed(data.isClosed ?? false)
                })
                .catch(() => {})
        })
    }, [])

    const pickStoreImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
            base64: true,
        })
        if (result.canceled) return
        const uri = result.assets[0].uri
        const base64 = result.assets[0].base64
        if (!base64) return
        const token = await getToken()
        try {
            const res = await fetch(`${API_URL}/upload`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: base64 as string, mimeType: 'image/jpeg' }),
            })
            const data = await res.json()
            if (!res.ok) { Alert.alert('오류', data.message ?? '업로드에 실패했어요'); return }
            const base = API_URL?.replace('/api', '') ?? 'http://10.0.2.2:3000'
            const imageUrl = `${base}${data.path}`
            setStoreImage(imageUrl)
            const patchRes = await fetch(`${API_URL}/stores/my`, {
                method: 'PATCH',
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageUrl }),
            })
            if (!patchRes.ok) Alert.alert('오류', '이미지 저장에 실패했어요')
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없어요')
        }
    }

    const openEdit = () => {
        setEditName(storeName)
        setEditAddress(storeAddress)
        setEditPhone(storePhone)
        setEditVisible(true)
    }

    const saveEdit = async () => {
        setSaving(true)
        try {
            let lat: number | undefined
            let lng: number | undefined

            try {
                const geocoded = await Location.geocodeAsync(editAddress)
                if (geocoded.length > 0) {
                    lat = geocoded[0].latitude
                    lng = geocoded[0].longitude
                }
            } catch {}

            const token = await getToken()
            const body: any = { name: editName, address: editAddress, phone: editPhone }
            if (lat !== undefined && lng !== undefined) { body.lat = lat; body.lng = lng }

            const res = await fetch(`${API_URL}/stores/my`, {
                method: 'PATCH',
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            const data = await res.json()
            if (!res.ok) {
                Alert.alert('오류', data.message ?? '저장에 실패했어요')
                return
            }
            setStoreName(editName)
            setStoreAddress(editAddress)
            setStorePhone(editPhone)
            if (lat && lng) setCoords({ lat, lng })
            setEditVisible(false)
        } catch (e) {
            Alert.alert('오류', '서버에 연결할 수 없어요')
        } finally {
            setSaving(false)
        }
    }

    const handleLogout = async () => {
        await clearAuth()
        router.replace('/(auth)/storeLogin' as any)
    }

    const displayName = storeName || '내 가게'

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
                <View style={s.profile}>
                    <TouchableOpacity style={s.logoWrap} activeOpacity={0.8} onPress={pickStoreImage}>
                        {storeImage ? (
                            <Image source={{ uri: storeImage }} style={s.logoImg} />
                        ) : (
                            <Text style={s.logoGlyph}>{displayName[0]}</Text>
                        )}
                        <View style={s.editBadge}>
                            <Ionicons name="camera" size={11} color="#fff" />
                        </View>
                    </TouchableOpacity>
                    <View style={s.profileText}>
                        <Text style={s.storeName}>{displayName}</Text>
                        <Text style={s.storeMeta}>{storeAddress}</Text>
                    </View>
                    <View style={s.statusPill}>
                        <View style={s.statusDot} />
                        <Text style={s.statusText}>영업중</Text>
                    </View>
                </View>

                <View style={s.statRow}>
                    {[
                        { value: '★ -', label: '가게 평점' },
                        { value: '-명', label: '단골 손님' },
                        { value: '-kg', label: '구한 음식' },
                    ].map((item) => (
                        <View key={item.label} style={s.statCard}>
                            <Text style={s.statValue}>{item.value}</Text>
                            <Text style={s.statLabel}>{item.label}</Text>
                        </View>
                    ))}
                </View>

                {coords && (
                    <View style={s.mapCard}>
                        <Text style={s.mapLabel}>가게 위치</Text>
                        <MapView
                            style={s.map}
                            region={{
                                latitude: coords.lat,
                                longitude: coords.lng,
                                latitudeDelta: 0.003,
                                longitudeDelta: 0.003,
                            }}
                            scrollEnabled={false}
                            zoomEnabled={false}
                        >
                            <Marker coordinate={{ latitude: coords.lat, longitude: coords.lng }} title={storeName} />
                        </MapView>
                        <Text style={s.mapAddress}>{storeAddress}</Text>
                    </View>
                )}

                <Text style={s.sectionLabel}>운영 관리</Text>
                <View style={s.menuCard}>
                    <MenuRow icon="time-outline" label="영업시간" sub="매일 07:00 – 21:30" divider />
                    <MenuRow icon="calendar-outline" label="휴무일 설정" sub="매주 월요일" divider />
                    <MenuRow icon="bag-outline" label="픽업 방식 안내" sub="매장 카운터에서 픽업 코드 확인" divider />
                    <MenuRow icon="star-outline" label="리뷰 관리" sub="준비 중" />
                </View>

                <View style={s.tempClosedCard}>
                    <Ionicons name="umbrella-outline" size={20} color={C.accent} />
                    <View style={{ flex: 1, gap: 2 }}>
                        <Text style={s.tempClosedTitle}>임시 휴업 모드</Text>
                        <Text style={s.tempClosedSub}>신규 예약을 잠시 받지 않아요</Text>
                    </View>
                    <Switch
                        value={tempClosed}
                        onValueChange={async (val) => {
                            setTempClosed(val)
                            const token = await getToken()
                            fetch(`${API_URL}/stores/my`, {
                                method: 'PATCH',
                                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                                body: JSON.stringify({ isClosed: val }),
                            }).catch(() => {})
                        }}
                        trackColor={{ false: C.border, true: C.green }}
                        thumbColor="#fff"
                    />
                </View>

                <Text style={s.sectionLabel}>계정</Text>
                <View style={s.menuCard}>
                    <MenuRow icon="business-outline" label="가게 정보 수정" onPress={openEdit} divider />
                    <MenuRow icon="card-outline" label="정산 계좌 관리" divider />
                    <MenuRow icon="notifications-outline" label="알림 설정" divider />
                    <MenuRow icon="chatbubble-outline" label="사장님 고객센터" />
                </View>

                <TouchableOpacity style={s.logout} activeOpacity={0.7} onPress={handleLogout}>
                    <Text style={s.logoutText}>로그아웃</Text>
                </TouchableOpacity>
            </ScrollView>

            <Modal visible={editVisible} animationType="slide" transparent>
                <View style={s.modalOverlay}>
                    <View style={s.modalSheet}>
                        <View style={s.modalHeader}>
                            <Text style={s.modalTitle}>가게 정보 수정</Text>
                            <TouchableOpacity onPress={() => setEditVisible(false)}>
                                <Ionicons name="close" size={22} color={C.placeholder} />
                            </TouchableOpacity>
                        </View>

                        <View style={s.modalForm}>
                            <Text style={s.fieldLabel}>가게명</Text>
                            <TextInput
                                style={s.fieldInput}
                                value={editName}
                                onChangeText={setEditName}
                                placeholder="가게명을 입력하세요"
                                placeholderTextColor={C.placeholder}
                            />
                            <Text style={s.fieldLabel}>주소</Text>
                            <TextInput
                                style={s.fieldInput}
                                value={editAddress}
                                onChangeText={setEditAddress}
                                placeholder="도로명 주소"
                                placeholderTextColor={C.placeholder}
                            />
                            <Text style={s.fieldLabel}>전화번호</Text>
                            <TextInput
                                style={s.fieldInput}
                                value={editPhone}
                                onChangeText={setEditPhone}
                                placeholder="010-0000-0000"
                                placeholderTextColor={C.placeholder}
                                keyboardType="phone-pad"
                            />
                        </View>

                        <TouchableOpacity
                            style={[s.saveBtn, { backgroundColor: C.green }]}
                            activeOpacity={0.85}
                            onPress={saveEdit}
                        >
                            <Text style={s.saveBtnText}>{saving ? '저장 중...' : '저장'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.bg },
    profile: {
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 22,
        paddingTop: 16,
        paddingBottom: 20,
    },
    logoWrap: {
        width: 76,
        height: 76,
        borderRadius: 22,
        backgroundColor: '#243018',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoGlyph: { fontSize: 26, fontWeight: '800', color: '#8FCB6A' },
    logoImg: { width: 76, height: 76, borderRadius: 22 },
    editBadge: {
        position: 'absolute',
        bottom: -6,
        right: -6,
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: C.green,
        borderWidth: 3,
        borderColor: C.bg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileText: { alignItems: 'center', gap: 3 },
    storeName: { fontSize: 19, fontWeight: '800', color: C.text, letterSpacing: -0.4 },
    storeMeta: { fontSize: 13, color: C.placeholder, fontWeight: '500' },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#EAF3E1',
        paddingHorizontal: 13,
        paddingVertical: 6,
        borderRadius: 10,
    },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
    statusText: { fontSize: 12, fontWeight: '700', color: C.green },
    statRow: { flexDirection: 'row', gap: 11, paddingHorizontal: 22 },
    statCard: {
        flex: 1,
        backgroundColor: C.field,
        borderRadius: 16,
        paddingVertical: 14,
        alignItems: 'center',
        gap: 4,
    },
    statValue: { fontSize: 18, fontWeight: '800', color: C.text },
    statLabel: { fontSize: 11, color: C.muted, fontWeight: '600' },
    sectionLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: C.placeholder,
        paddingHorizontal: 22,
        marginTop: 24,
        marginBottom: 12,
    },
    menuCard: {
        marginHorizontal: 22,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 18,
        overflow: 'hidden',
    },
    tempClosedCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
        marginHorizontal: 22,
        marginTop: 12,
        backgroundColor: '#FCEEE3',
        borderRadius: 16,
        padding: 15,
    },
    tempClosedTitle: { fontSize: 14, fontWeight: '700', color: C.text },
    tempClosedSub: { fontSize: 12, color: C.accent, fontWeight: '500' },
    mapCard: {
        marginHorizontal: 22,
        marginTop: 20,
        borderRadius: 18,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: C.border,
    },
    mapLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: C.placeholder,
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 10,
    },
    map: {
        height: 160,
        width: '100%',
    },
    mapAddress: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    logout: { alignItems: 'center', paddingVertical: 22 },
    logoutText: { fontSize: 13, color: C.placeholder, fontWeight: '600' },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    modalSheet: {
        backgroundColor: C.bg,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        gap: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    modalTitle: { fontSize: 17, fontWeight: '800', color: C.text },
    modalForm: { gap: 12 },
    fieldLabel: { fontSize: 13, fontWeight: '600', color: C.label, paddingLeft: 4, marginBottom: -4 },
    fieldInput: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 14,
        paddingVertical: 13,
        paddingHorizontal: 16,
        fontSize: 15,
        color: C.text,
    },
    saveBtn: {
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 4,
    },
    saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
})
