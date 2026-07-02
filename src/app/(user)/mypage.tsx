import ChartBar from '@/components/chartBar'
import { Colors, Palette } from '@/constants/theme'
import { clearAuth, getEmail, getName } from '@/lib/auth'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { Alert, Animated, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

const MONTHLY = [
    { month: '2월', value: 1.2 },
    { month: '3월', value: 2.4 },
    { month: '4월', value: 3.1 },
    { month: '5월', value: 4.3 },
    { month: '6월', value: 5.9 },
]
const MAX = Math.max(...MONTHLY.map((m) => m.value))

const MENU: { icon: keyof typeof Ionicons.glyphMap; label: string }[] = [
    { icon: 'location-outline', label: '픽업 주소 관리' },
    { icon: 'card-outline', label: '결제 수단' },
    { icon: 'notifications-outline', label: '알림 설정' },
    { icon: 'chatbubble-outline', label: '고객센터' },
    { icon: 'document-text-outline', label: '약관 및 정책' },
]

const won = (n: number) => n.toLocaleString('ko-KR')

function TreeProgress({ C, ratio }: { C: Palette; ratio: number }) {
    const fill = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.timing(fill, {
            toValue: ratio,
            duration: 800,
            delay: 200,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start()
    }, [fill, ratio])

    const width = fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })

    return (
        <View style={{ marginTop: 12, height: 10, backgroundColor: '#DCE7CF', borderRadius: 6, overflow: 'hidden' }}>
            <Animated.View style={{ height: '100%', width, backgroundColor: C.green, borderRadius: 6 }} />
        </View>
    )
}

export default function MyPageScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const router = useRouter()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    useEffect(() => {
        getName().then((v) => setName(v ?? ''))
        getEmail().then((v) => setEmail(v ?? ''))
    }, [])

    const handleLogout = () => {
        Alert.alert('로그아웃', '로그아웃 하시겠어요?', [
            { text: '취소', style: 'cancel' },
            {
                text: '로그아웃', style: 'destructive', onPress: async () => {
                    await clearAuth()
                    router.replace('/(auth)/login' as any)
                }
            },
        ])
    }

    return (
        <View style={s.safe}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
                <View style={s.profile}>
                    <View style={s.avatar}>
                        <Text style={s.avatarText}>W</Text>
                    </View>
                    <View style={s.profileBody}>
                        <Text style={s.name}>{name ? `${name}님` : '...'}</Text>
                        <Text style={s.email}>{email}</Text>
                    </View>
                    <TouchableOpacity style={s.settingsBtn} activeOpacity={0.7}>
                        <Text style={{ fontSize: 16 }}>⚙️</Text>
                    </TouchableOpacity>
                </View>

                <View style={s.hero}>
                    <View style={s.heroLeaf} />
                    <View style={s.heroLabelRow}>
                        <Text style={{ fontSize: 15 }}>🌱</Text>
                        <Text style={s.heroLabel}>내가 아낀 탄소</Text>
                    </View>
                    <View style={s.heroValueRow}>
                        <Text style={s.heroValue}>18.4</Text>
                        <Text style={s.heroUnit}>kg CO₂e</Text>
                    </View>
                    <Text style={s.heroCaption}>
                        🌳 30년생 나무 <Text style={s.heroBold}>2.8그루</Text>가 1년간 흡수하는 양이에요
                    </Text>
                </View>

                <View style={s.stats}>
                    {[
                        { v: '12', l: '구한 음식' },
                        { v: won(48700), l: '아낀 금액(원)' },
                        { v: '7일', l: '연속 실천' },
                    ].map((stat) => (
                        <View key={stat.l} style={s.statCard}>
                            <Text style={s.statValue}>{stat.v}</Text>
                            <Text style={s.statLabel}>{stat.l}</Text>
                        </View>
                    ))}
                </View>

                <View style={s.chartCard}>
                    <View style={s.chartHead}>
                        <Text style={s.chartTitle}>월별 탄소 절감</Text>
                        <Text style={s.chartUnit}>kg CO₂e</Text>
                    </View>
                    <View style={s.chartBody}>
                        {MONTHLY.map((m, i) => (
                            <ChartBar
                                key={m.month}
                                C={C}
                                label={m.month}
                                value={m.value}
                                ratio={m.value / MAX}
                                highlight={i === MONTHLY.length - 1}
                                delay={i * 90}
                            />
                        ))}
                    </View>
                </View>

                <View style={s.progressCard}>
                    <View style={s.progressHead}>
                        <Text style={s.progressTitle}>🌳 다음 나무까지</Text>
                        <Text style={s.progressLeft}>1.3kg 남음</Text>
                    </View>
                    <TreeProgress C={C} ratio={0.68} />
                    <Text style={s.progressHint}>조금만 더 실천하면 3그루째를 채워요!</Text>
                </View>

                <View style={s.menu}>
                    {MENU.map((m, i) => (
                        <TouchableOpacity
                            key={m.label}
                            activeOpacity={0.6}
                            style={[s.menuItem, s.menuDivider]}
                        >
                            <Ionicons name={m.icon} size={20} color={C.label} />
                            <Text style={s.menuLabel}>{m.label}</Text>
                            <Text style={s.chevron}>›</Text>
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity activeOpacity={0.6} style={s.menuItem} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={20} color={C.accent} />
                        <Text style={[s.menuLabel, { color: C.accent }]}>로그아웃</Text>
                    </TouchableOpacity>
                </View>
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
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        paddingHorizontal: 22,
        paddingTop: 8,
        paddingBottom: 20,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 22,
        backgroundColor: C.green,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: C.green,
        shadowOpacity: 0.28,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: '800',
        color: '#fff',
    },
    profileBody: {
        flex: 1,
        gap: 3,
    },
    name: {
        fontSize: 19,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
    },
    email: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '500',
    },
    settingsBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: C.field,
        justifyContent: 'center',
        alignItems: 'center',
    },
    hero: {
        marginHorizontal: 22,
        backgroundColor: C.green,
        borderRadius: 26,
        padding: 22,
        overflow: 'hidden',
        shadowColor: C.green,
        shadowOpacity: 0.28,
        shadowRadius: 32,
        shadowOffset: { width: 0, height: 16 },
        elevation: 8,
    },
    heroLeaf: {
        position: 'absolute',
        right: -24,
        top: -24,
        width: 130,
        height: 130,
        borderTopLeftRadius: 91,
        borderBottomRightRadius: 91,
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    heroLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },
    heroLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.9)',
    },
    heroValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
        marginTop: 12,
    },
    heroValue: {
        fontSize: 44,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: -1.2,
        lineHeight: 46,
    },
    heroUnit: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    heroCaption: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.85)',
        fontWeight: '500',
        marginTop: 10,
    },
    heroBold: {
        fontWeight: '800',
        color: '#fff',
    },
    stats: {
        flexDirection: 'row',
        gap: 11,
        paddingHorizontal: 22,
        paddingTop: 16,
    },
    statCard: {
        flex: 1,
        backgroundColor: C.field,
        borderRadius: 18,
        paddingVertical: 15,
        paddingHorizontal: 12,
        alignItems: 'center',
        gap: 5,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: C.text,
    },
    statLabel: {
        fontSize: 11,
        color: C.muted,
        fontWeight: '600',
    },
    chartCard: {
        marginHorizontal: 22,
        marginTop: 22,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 22,
        padding: 20,
    },
    chartHead: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
    },
    chartTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: C.text,
    },
    chartUnit: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '600',
    },
    chartBody: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 10,
        height: 164,
        marginTop: 20,
    },
    progressCard: {
        marginHorizontal: 22,
        marginTop: 16,
        backgroundColor: C.field,
        borderRadius: 20,
        padding: 18,
    },
    progressHead: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    progressTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: C.text,
    },
    progressLeft: {
        fontSize: 13,
        fontWeight: '700',
        color: C.green,
    },
    progressHint: {
        fontSize: 12,
        color: C.muted,
        fontWeight: '500',
        marginTop: 9,
    },
    menu: {
        marginHorizontal: 22,
        marginTop: 22,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        paddingVertical: 15,
        paddingHorizontal: 4,
    },
    menuDivider: {
        borderBottomWidth: 1,
        borderBottomColor: '#F1F3EC',
    },
    menuLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: C.text,
    },
    chevron: {
        color: '#c3ccb8',
        fontSize: 18,
    },
})
