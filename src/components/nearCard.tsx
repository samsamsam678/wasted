import { Palette } from '@/constants/theme'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Deal } from './closingCard'

const won = (n: number) => n.toLocaleString('ko-KR')

export default function NearbyCard({ deal, C, onPress, onToggleLike }: { deal: Deal; C: Palette; onPress?: () => void; onToggleLike?: () => void }) {
    const s = styles(C)
    return (
        <TouchableOpacity style={s.nCard} activeOpacity={0.9} onPress={onPress}>
            <View style={s.nThumb}>
                {deal.imageUrl && <Image source={{ uri: deal.imageUrl }} style={s.thumbImg} />}
                <View style={s.badgeSm}><Text style={s.badgeText}>-{deal.discount}%</Text></View>
            </View>
            <View style={s.nBody}>
                <View style={s.nTitleRow}>
                    <Text style={s.nName}>{deal.name}</Text>
                    <TouchableOpacity onPress={onToggleLike} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                        <Text style={[s.heart, deal.liked && { color: C.accent }]}>{deal.liked ? '♥' : '♡'}</Text>
                    </TouchableOpacity>
                </View>
                <Text style={s.cMeta}>{deal.category} · {deal.distance} · ★ {deal.rating}</Text>
                <View style={s.nPriceRow}>
                    <View style={s.pickupTag}><Text style={s.pickupText}>{deal.pickup}</Text></View>
                    <Text style={s.origin}>{won(deal.origin)}</Text>
                    <Text style={s.priceSm}>{won(deal.price)}원</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    nCard: {
        flexDirection: 'row',
        gap: 14,
        alignItems: 'center',
    },
    nThumb: {
        width: 92,
        height: 92,
        borderRadius: 18,
        backgroundColor: C.field,
        overflow: 'hidden',
    },
    thumbImg: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    badgeSm: {
        position: 'absolute',
        top: 7,
        left: 7,
        backgroundColor: C.accent,
        paddingHorizontal: 7,
        paddingVertical: 3,
        borderRadius: 8,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '800',
    },
    nBody: {
        flex: 1,
        gap: 5,
    },
    nTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    nName: {
        fontSize: 16,
        fontWeight: '700',
        color: C.text,
    },
    heart: {
        fontSize: 14,
        color: C.placeholder,
    },
    cMeta: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    nPriceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 2,
    },
    pickupTag: {
        backgroundColor: C.field,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 7,
    },
    pickupText: {
        fontSize: 11,
        fontWeight: '700',
        color: C.label,
    },
    origin: {
        fontSize: 13,
        color: '#b3bfa6',
        textDecorationLine: 'line-through',
    },
    priceSm: {
        fontSize: 15,
        fontWeight: '800',
        color: C.green,
    },
})
