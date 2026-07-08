import MenuRow from '@/components/menuRow'
import { Colors, Palette } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const store = {
    name: '오월의 종',
    category: '베이커리',
    dong: '역삼동',
    closeTime: '21:30',
    rating: 4.8,
    regulars: 312,
    savedKg: 186,
}

export default function StoreMyPageScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const router = useRouter()

    const insets = useSafeAreaInsets()
    const [tempClosed, setTempClosed] = useState(false)

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
                <View style={s.profile}>
                    <View style={s.logoWrap}>
                        <Text style={s.logoGlyph}>{store.name[0]}</Text>
                        <TouchableOpacity style={s.editBadge} activeOpacity={0.8}>
                            <Ionicons name="pencil" size={11} color="#fff" />
                        </TouchableOpacity>
                    </View>
                    <View style={s.profileText}>
                        <Text style={s.storeName}>{store.name}</Text>
                        <Text style={s.storeMeta}>{store.category} · {store.dong}</Text>
                    </View>
                    <View style={s.statusPill}>
                        <View style={s.statusDot} />
                        <Text style={s.statusText}>영업중 · {store.closeTime}에 마감</Text>
                    </View>
                </View>

                <View style={s.statRow}>
                    {[
                        { value: `★ ${store.rating}`, label: '가게 평점' },
                        { value: `${store.regulars}명`, label: '단골 손님' },
                        { value: `${store.savedKg}kg`, label: '구한 음식' },
                    ].map((item) => (
                        <View key={item.label} style={s.statCard}>
                            <Text style={s.statValue}>{item.value}</Text>
                            <Text style={s.statLabel}>{item.label}</Text>
                        </View>
                    ))}
                </View>

                <Text style={s.sectionLabel}>운영 관리</Text>
                <View style={s.menuCard}>
                    <MenuRow icon="time-outline" label="영업시간" sub="매일 07:00 – 21:30" divider />
                    <MenuRow icon="calendar-outline" label="휴무일 설정" sub="매주 월요일" divider />
                    <MenuRow icon="bag-outline" label="픽업 방식 안내" sub="매장 카운터에서 픽업 코드 확인" divider />
                    <MenuRow icon="star-outline" label="리뷰 관리" sub="★4.8 · 답글 대기 3개" />
                </View>

                <View style={s.tempClosedCard}>
                    <Ionicons name="umbrella-outline" size={20} color={C.accent} />
                    <View style={{ flex: 1, gap: 2 }}>
                        <Text style={s.tempClosedTitle}>임시 휴업 모드</Text>
                        <Text style={s.tempClosedSub}>신규 예약을 잠시 받지 않아요</Text>
                    </View>
                    <Switch
                        value={tempClosed}
                        onValueChange={setTempClosed}
                        trackColor={{ false: C.border, true: C.green }}
                        thumbColor="#fff"
                    />
                </View>

                <Text style={s.sectionLabel}>계정</Text>
                <View style={s.menuCard}>
                    <MenuRow icon="business-outline" label="사업자 정보 관리" divider />
                    <MenuRow icon="card-outline" label="정산 계좌 관리" divider />
                    <MenuRow icon="notifications-outline" label="알림 설정" divider />
                    <MenuRow icon="chatbubble-outline" label="사장님 고객센터" />
                </View>

                <TouchableOpacity style={s.logout} activeOpacity={0.7}>
                    <Text style={s.logoutText}>로그아웃</Text>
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
    logoGlyph: {
        fontSize: 26,
        fontWeight: '800',
        color: '#8FCB6A',
    },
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
    profileText: {
        alignItems: 'center',
        gap: 3,
    },
    storeName: {
        fontSize: 19,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
    },
    storeMeta: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '500',
    },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#EAF3E1',
        paddingHorizontal: 13,
        paddingVertical: 6,
        borderRadius: 10,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: C.green,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '700',
        color: C.green,
    },
    statRow: {
        flexDirection: 'row',
        gap: 11,
        paddingHorizontal: 22,
    },
    statCard: {
        flex: 1,
        backgroundColor: C.field,
        borderRadius: 16,
        paddingVertical: 14,
        alignItems: 'center',
        gap: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '800',
        color: C.text,
    },
    statLabel: {
        fontSize: 11,
        color: C.muted,
        fontWeight: '600',
    },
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
    tempClosedTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: C.text,
    },
    tempClosedSub: {
        fontSize: 12,
        color: C.accent,
        fontWeight: '500',
    },
    logout: {
        alignItems: 'center',
        paddingVertical: 22,
    },
    logoutText: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '600',
    },
})
