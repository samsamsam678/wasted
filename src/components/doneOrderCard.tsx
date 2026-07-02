import { Palette } from '@/constants/theme'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export type DoneOrder = {
    id: string
    store: string
    menu: string
    date: string
    month: string
    origin: number
    price: number
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function DoneOrderCard({ order, C }: { order: DoneOrder; C: Palette }) {
    const s = styles(C)

    return (
        <View style={s.row}>
            <View style={s.thumb} />
            <View style={{ flex: 1, gap: 4 }}>
                <View style={s.top}>
                    <Text style={s.name}>{order.store}</Text>
                    <Text style={s.date}>{order.date}</Text>
                </View>
                <Text style={s.menu}>{order.menu}</Text>
                <View style={s.bottom}>
                    <View style={s.priceRow}>
                        <Text style={s.origin}>{won(order.origin)}</Text>
                        <Text style={s.price}>{won(order.price)}원</Text>
                    </View>
                    <TouchableOpacity style={s.reorderBtn} activeOpacity={0.7}>
                        <Text style={s.reorderText}>재주문</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: 14,
        alignItems: 'center',
        padding: 2,
    },
    thumb: {
        width: 62,
        height: 62,
        borderRadius: 15,
        backgroundColor: C.field,
    },
    top: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
        color: C.text,
    },
    date: {
        fontSize: 12,
        color: '#a3ad96',
        fontWeight: '600',
    },
    menu: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    bottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
    },
    origin: {
        fontSize: 12,
        color: '#b3bfa6',
        textDecorationLine: 'line-through',
    },
    price: {
        fontSize: 14,
        fontWeight: '800',
        color: C.label,
    },
    reorderBtn: {
        backgroundColor: '#EAF3E1',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    reorderText: {
        fontSize: 12,
        fontWeight: '700',
        color: C.green,
    },
})
