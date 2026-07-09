import { Palette } from '@/constants/theme'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export type Deal = {
    id: string
    name: string
    category: string
    distance: string
    pickup: string
    rating: number
    discount: number
    origin: number
    price: number
    left: number
    liked: boolean
    imageUrl?: string
    productId?: string
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function ClosingCard({ deal, C, onPress }: { deal: Deal; C: Palette; onPress?: () => void }) {
    const s = styles(C)
    return (
        <TouchableOpacity style={s.cCard} activeOpacity={0.9} onPress={onPress}>
            <View style={s.cThumb}>
                {deal.imageUrl && <Image source={{ uri: deal.imageUrl }} style={s.thumbImg} />}
                <View style={s.badge}><Text style={s.badgeText}>-{deal.discount}%</Text></View>
                <View style={s.leftTag}><Text style={s.leftTagText}>{deal.left}개 남음</Text></View>
            </View>
            <View style={{ gap: 4 }}>
                <Text style={s.cName}>{deal.name}</Text>
                <Text style={s.cMeta}>{deal.pickup} · {deal.distance}</Text>
                <View style={s.priceRow}>
                    <Text style={s.origin}>{won(deal.origin)}</Text>
                    <Text style={s.price}>{won(deal.price)}원</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    cCard: {
        width: 166,
        gap: 10,
    },
    cThumb: {
        height: 118,
        borderRadius: 18,
        backgroundColor: C.field,
        overflow: 'hidden',
    },
    thumbImg: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    badge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: C.accent,
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 9,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '800',
    },
    leftTag: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'rgba(36,48,24,0.78)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    leftTagText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    cName: {
        fontSize: 15,
        fontWeight: '700',
        color: C.text,
    },
    cMeta: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
        marginTop: 2,
    },
    origin: {
        fontSize: 13,
        color: '#b3bfa6',
        textDecorationLine: 'line-through',
    },
    price: {
        fontSize: 16,
        fontWeight: '800',
        color: C.green,
    },
})
