import { Colors, Palette } from '@/constants/theme'
import { useState } from 'react'
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const won = (n: number) => n.toLocaleString('ko-KR')

type ReservationRequest = {
    id: string
    menu: string
    customer: string
    requestedAt: string
    origin: number
    price: number
}

type Product = {
    id: string
    name: string
    closeTime: string
    stock: number
    price: number
}

const INITIAL_REQUESTS: ReservationRequest[] = [
    { id: 'r1', menu: '모둠 빵 세트 · 2개', customer: '김민지', requestedAt: '방금 요청', origin: 26000, price: 11800 },
    { id: 'r2', menu: '크루아상 세트 · 1개', customer: '이준호', requestedAt: '3분 전', origin: 9000, price: 4500 },
]

const PRODUCTS: Product[] = [
    { id: 'p1', name: '모둠 빵 세트', closeTime: '21:30', stock: 5, price: 5900 },
    { id: 'p2', name: '크루아상 세트', closeTime: '21:00', stock: 3, price: 4500 },
    { id: 'p3', name: '치아바타 3종', closeTime: '20:00', stock: 0, price: 3300 },
]


export default function OwnerHomeScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const insets = useSafeAreaInsets()
    const [open, setOpen] = useState(true)
    const [requests, setRequests] = useState(INITIAL_REQUESTS)

    const handle = (id: string) => {
        setRequests((list) => list.filter((r) => r.id !== id))
    }

    return (
        <View style={s.safe}>
            <View style={[s.header, { paddingTop: insets.top + 16 }]}>
                <View style={s.storeRow}>
                    <View style={s.storeInfo}>
                        <View style={s.storeLogo}>
                            <Text style={s.storeLogoText}>종</Text>
                        </View>
                        <View>
                            <Text style={s.storeName}>오월의 종</Text>
                            <Text style={s.storeMeta}>역삼동 · 베이커리</Text>
                        </View>
                    </View>
                    <View style={s.toggleWrap}>
                        <Text style={[s.toggleLabel, { color: open ? '#8FCB6A' : 'rgba(255,255,255,0.5)' }]}>
                            {open ? '영업중' : '영업종료'}
                        </Text>
                        <Switch
                            value={open}
                            onValueChange={setOpen}
                            trackColor={{ true: C.green, false: '#555' }}
                            thumbColor="#fff"
                        />
                    </View>
                </View>

                <View style={s.summaryRow}>
                    {[
                        { label: '오늘 예약', value: '7건' },
                        { label: '오늘 매출', value: `${won(41300)}원` },
                        { label: '판매 상품', value: '3개' },
                    ].map((item) => (
                        <View key={item.label} style={s.summaryCard}>
                            <Text style={s.summaryLabel}>{item.label}</Text>
                            <Text style={s.summaryValue}>{item.value}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
                <View style={s.section}>
                    <View style={s.sectionHead}>
                        <View style={s.sectionTitleRow}>
                            <Text style={s.sectionTitle}>새 예약 요청</Text>
                            {requests.length > 0 && (
                                <View style={s.badge}>
                                    <Text style={s.badgeText}>{requests.length}</Text>
                                </View>
                            )}
                        </View>
                    </View>

                    {requests.length === 0 ? (
                        <Text style={s.empty}>새 예약 요청이 없어요</Text>
                    ) : (
                        requests.map((r) => (
                            <View key={r.id} style={s.requestCard}>
                                <View style={s.requestTop}>
                                    <View style={s.thumb} />
                                    <View style={{ flex: 1, gap: 3 }}>
                                        <Text style={s.menuName}>{r.menu}</Text>
                                        <Text style={s.subtle}>{r.customer}님 · {r.requestedAt}</Text>
                                    </View>
                                    <View style={{ alignItems: 'flex-end', gap: 2 }}>
                                        <Text style={s.origin}>{won(r.origin)}</Text>
                                        <Text style={s.price}>{won(r.price)}원</Text>
                                    </View>
                                </View>
                                <View style={s.actions}>
                                    <TouchableOpacity style={s.rejectBtn} activeOpacity={0.7} onPress={() => handle(r.id)}>
                                        <Text style={s.rejectText}>거절</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={s.acceptBtn} activeOpacity={0.85} onPress={() => handle(r.id)}>
                                        <Text style={s.acceptText}>수락하기</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))
                    )}
                </View>

                <View style={s.section}>
                    <View style={s.sectionHead}>
                        <Text style={s.sectionTitle}>판매 중인 상품</Text>
                        <TouchableOpacity activeOpacity={0.7}>
                            <Text style={s.addProduct}>+ 상품 등록</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={s.productList}>
                        {PRODUCTS.map((p) => {
                            const soldout = p.stock === 0
                            return (
                                <View key={p.id} style={[s.productRow, soldout && s.productDim]}>
                                    <View style={[s.productThumb, soldout && s.productThumbSoldout]}>
                                        {soldout && <Text style={s.soldoutText}>품절</Text>}
                                    </View>
                                    <View style={{ flex: 1, gap: 3 }}>
                                        <Text style={s.productName}>{p.name}</Text>
                                        <Text style={s.subtle}>
                                            마감 {p.closeTime} ·{' '}
                                            <Text style={{ color: soldout ? C.accent : C.green, fontWeight: '700' }}>
                                                {soldout ? '품절' : `${p.stock}개 남음`}
                                            </Text>
                                        </Text>
                                    </View>
                                    <Text style={[s.productPrice, soldout && { color: C.placeholder }]}>
                                        {won(p.price)}원
                                    </Text>
                                </View>
                            )
                        })}
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

const HEADER_BG = '#243018'

const styles = (C: Palette) => StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    header: {
        backgroundColor: HEADER_BG,
        paddingHorizontal: 22,
        paddingTop: 0,
        paddingBottom: 20,
        gap: 18,
    },
    storeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    storeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    storeLogo: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: C.green,
        justifyContent: 'center',
        alignItems: 'center',
    },
    storeLogoText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#fff',
    },
    storeName: {
        fontSize: 17,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: -0.4,
    },
    storeMeta: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        fontWeight: '500',
        marginTop: 2,
    },
    toggleWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    toggleLabel: {
        fontSize: 12,
        fontWeight: '700',
    },
    summaryRow: {
        flexDirection: 'row',
        gap: 11,
    },
    summaryCard: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 16,
        padding: 14,
    },
    summaryLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        fontWeight: '600',
    },
    summaryValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#fff',
        marginTop: 5,
        letterSpacing: -0.4,
    },
    scroll: {
        paddingVertical: 22,
        gap: 24,
    },
    section: {
        gap: 13,
    },
    sectionHead: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 22,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
    },
    badge: {
        minWidth: 22,
        height: 22,
        paddingHorizontal: 7,
        borderRadius: 11,
        backgroundColor: C.accent,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '800',
    },
    addProduct: {
        fontSize: 13,
        color: C.green,
        fontWeight: '700',
    },
    empty: {
        fontSize: 14,
        color: C.placeholder,
        fontWeight: '500',
        textAlign: 'center',
        paddingVertical: 24,
        marginHorizontal: 22,
    },
    requestCard: {
        marginHorizontal: 22,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 20,
        padding: 16,
        gap: 14,
    },
    requestTop: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
    },
    thumb: {
        width: 52,
        height: 52,
        borderRadius: 13,
        backgroundColor: C.field,
    },
    menuName: {
        fontSize: 15,
        fontWeight: '700',
        color: C.text,
    },
    subtle: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    origin: {
        fontSize: 11,
        color: C.muted,
        textDecorationLine: 'line-through',
    },
    price: {
        fontSize: 16,
        fontWeight: '800',
        color: C.green,
    },
    actions: {
        flexDirection: 'row',
        gap: 9,
    },
    rejectBtn: {
        flex: 1,
        paddingVertical: 12,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 13,
        alignItems: 'center',
    },
    rejectText: {
        fontSize: 14,
        fontWeight: '700',
        color: C.placeholder,
    },
    acceptBtn: {
        flex: 2,
        paddingVertical: 12,
        backgroundColor: C.green,
        borderRadius: 13,
        alignItems: 'center',
        shadowColor: C.green,
        shadowOpacity: 0.25,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
    },
    acceptText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#fff',
    },
    productList: {
        paddingHorizontal: 22,
        gap: 11,
    },
    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        backgroundColor: C.field,
        borderRadius: 16,
        padding: 12,
    },
    productDim: {
        opacity: 0.55,
    },
    productThumb: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: C.border,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
    productThumbSoldout: {
        backgroundColor: 'rgba(36,48,24,0.35)',
    },
    soldoutText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '800',
    },
    productName: {
        fontSize: 14,
        fontWeight: '700',
        color: C.text,
    },
    productPrice: {
        fontSize: 14,
        fontWeight: '800',
        color: C.green,
    },
})
