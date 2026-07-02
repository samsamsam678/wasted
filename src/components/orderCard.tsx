import { Palette } from '@/constants/theme'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export type OrderStatus = 'ready' | 'preparing'

export type ActiveOrder = {
    id: string
    code: string
    status: OrderStatus
    statusLabel: string
    deadline: string
    store: string
    menu: string
    price: number
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function ActiveOrderCard({ order, C }: { order: ActiveOrder; C: Palette }) {
    const s = styles(C)
    const ready = order.status === 'ready'

    return (
        <View style={[s.card, { borderColor: ready ? '#DCE7CF' : C.border }]}>
            <View style={[s.banner, ready ? s.bannerReady : s.bannerPrep]}>
                <View style={{ gap: 3 }}>
                    <Text style={[s.bannerLabel, ready && s.onGreenDim]}>픽업 코드</Text>
                    <Text style={[s.bannerCode, ready && s.onGreen]}>{order.code}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 3 }}>
                    <View style={[s.statusTag, ready ? s.statusTagReady : s.statusTagPrep]}>
                        <View style={[s.statusDot, { backgroundColor: ready ? '#fff' : C.accent }]} />
                        <Text style={[s.statusText, { color: ready ? '#fff' : C.accent }]}>{order.statusLabel}</Text>
                    </View>
                    <Text style={[s.deadline, ready && s.onGreenDim]}>{order.deadline}</Text>
                </View>
            </View>

            <View style={s.storeRow}>
                <View style={s.thumb} />
                <View style={{ flex: 1, gap: 4 }}>
                    <Text style={s.storeName}>{order.store}</Text>
                    <Text style={s.storeMenu}>{order.menu}</Text>
                    <Text style={s.storePrice}>{won(order.price)}원</Text>
                </View>
                <TouchableOpacity style={s.actionBtn} activeOpacity={0.7}>
                    <Text style={s.actionText}>{ready ? '길찾기' : '상세'}</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    card: {
        borderWidth: 1.5,
        borderRadius: 22,
        overflow: 'hidden',
    },
    banner: {
        paddingHorizontal: 18,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    bannerReady: {
        backgroundColor: C.green,
    },
    bannerPrep: {
        backgroundColor: C.field,
    },
    bannerLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: C.placeholder,
    },
    bannerCode: {
        fontSize: 24,
        fontWeight: '800',
        color: C.text,
        letterSpacing: 3,
    },
    onGreen: {
        color: '#fff',
    },
    onGreenDim: {
        color: 'rgba(255,255,255,0.85)',
    },
    statusTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 11,
        paddingVertical: 5,
        borderRadius: 9,
    },
    statusTagReady: {
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    statusTagPrep: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: C.border,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '700',
    },
    deadline: {
        fontSize: 12,
        fontWeight: '600',
        color: C.placeholder,
    },
    storeRow: {
        paddingHorizontal: 18,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    thumb: {
        width: 58,
        height: 58,
        borderRadius: 14,
        backgroundColor: C.field,
    },
    storeName: {
        fontSize: 16,
        fontWeight: '700',
        color: C.text,
    },
    storeMenu: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    storePrice: {
        fontSize: 15,
        fontWeight: '800',
        color: C.green,
    },
    actionBtn: {
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 11,
        paddingHorizontal: 14,
        paddingVertical: 9,
    },
    actionText: {
        fontSize: 13,
        fontWeight: '700',
        color: C.label,
    },
})
