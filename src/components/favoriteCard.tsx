import { Palette } from '@/constants/theme'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export type FavStatus = 'available' | 'soon' | 'soldout'

export type Fav = {
    id: string
    name: string
    category: string
    distance: string
    rating: number
    discount: number
    price: number
    status: FavStatus
    statusLabel: string
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function FavoriteCard({ fav, C, onToggle }: { fav: Fav; C: Palette; onToggle: () => void }) {
    const s = styles(C)
    const soldout = fav.status === 'soldout'
    const available = fav.status === 'available'

    return (
        <View style={[s.card, soldout && s.cardDim]}>
            <View style={s.thumb}>
                {soldout ? (
                    <View style={s.soldoutOverlay}>
                        <Text style={s.soldoutText}>품절</Text>
                    </View>
                ) : (
                    <View style={s.badge}>
                        <Text style={s.badgeText}>-{fav.discount}%</Text>
                    </View>
                )}
            </View>

            <View style={s.body}>
                <View style={s.cardTitleRow}>
                    <Text style={s.name}>{fav.name}</Text>
                    <TouchableOpacity onPress={onToggle} hitSlop={8}>
                        <Text style={s.heart}>♥</Text>
                    </TouchableOpacity>
                </View>
                <Text style={s.meta}>{fav.category} · {fav.distance} · ★ {fav.rating}</Text>

                <View style={s.statusRow}>
                    <View style={[s.statusTag, available ? s.statusOk : soldout ? s.statusOff : s.statusNeutral]}>
                        {available && <View style={s.statusDot} />}
                        <Text style={[s.statusText, available ? s.statusTextOk : soldout ? s.statusTextOff : s.statusTextNeutral]}>
                            {fav.statusLabel}
                        </Text>
                    </View>
                    <Text style={[s.price, soldout && s.priceOff]}>{won(fav.price)}원</Text>
                </View>
            </View>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    card: {
        flexDirection: 'row',
        gap: 14,
        alignItems: 'center',
    },
    cardDim: {
        opacity: 0.5,
    },
    thumb: {
        width: 96,
        height: 96,
        borderRadius: 18,
        backgroundColor: C.field,
        overflow: 'hidden',
    },
    badge: {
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
        fontSize: 11,
        fontWeight: '800',
    },
    soldoutOverlay: {
        flex: 1,
        backgroundColor: 'rgba(36,48,24,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    soldoutText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '800',
    },
    body: {
        flex: 1,
        gap: 5,
    },
    cardTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: C.text,
    },
    heart: {
        fontSize: 16,
        color: C.accent,
    },
    meta: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 3,
    },
    statusTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusOk: {
        backgroundColor: '#EAF3E1',
    },
    statusNeutral: {
        backgroundColor: C.field,
    },
    statusOff: {
        backgroundColor: '#EDEDE6',
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: C.green,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
    },
    statusTextOk: {
        color: C.green,
    },
    statusTextNeutral: {
        color: C.label,
    },
    statusTextOff: {
        color: C.placeholder,
    },
    price: {
        fontSize: 15,
        fontWeight: '800',
        color: C.green,
    },
    priceOff: {
        color: C.placeholder,
    },
})
