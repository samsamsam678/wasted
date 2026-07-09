import { Colors } from '@/constants/theme'
import { Alert, Image, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

export type ProductStatus = 'selling' | 'soldout' | 'hidden'

export type Product = {
    id: string
    name: string
    status: ProductStatus
    closeTime: string
    stock: number
    origin: number
    price: number
    imageUrl?: string
}

type Props = {
    product: Product
    onPress: () => void
    onDelete?: (id: string) => void
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function ProductCard({ product, onPress, onDelete }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles()

    const { status } = product
    const dimmed = status !== 'selling'

    const badge =
        status === 'selling'
            ? { label: '판매 중', bg: scheme === 'dark' ? '#22301A' : '#EAF3E1', fg: C.green, dot: true }
            : { label: status === 'soldout' ? '품절' : '숨김', bg: C.field, fg: C.placeholder, dot: false }

    const handleDelete = () => {
        Alert.alert('상품 삭제', `"${product.name}"을 삭제할까요?`, [
            { text: '취소', style: 'cancel' },
            { text: '삭제', style: 'destructive', onPress: () => onDelete?.(product.id) },
        ])
    }

    return (
        <TouchableOpacity
            style={[s.card, { borderColor: C.border }, dimmed && s.cardDim]}
            activeOpacity={0.85}
            onPress={onPress}
        >
            <View style={[s.thumb, { backgroundColor: C.field }]}>
                {product.imageUrl ? (
                    <Image source={{ uri: product.imageUrl }} style={s.thumbImg} />
                ) : null}
                {status === 'soldout' && (
                    <View style={s.soldoutOverlay}>
                        <Text style={s.soldoutText}>품절</Text>
                    </View>
                )}
            </View>
            <View style={s.body}>
                <Text style={[s.name, { color: C.text }]}>{product.name}</Text>
                <Text style={[s.meta, { color: C.placeholder }]}>
                    {status === 'hidden' ? '비활성 상태' : `마감 ${product.closeTime} · 재고 ${product.stock}개`}
                </Text>
                <View style={s.priceRow}>
                    {product.origin > 0 && (
                        <Text style={s.origin}>{won(product.origin)}</Text>
                    )}
                    <Text style={[s.price, { color: dimmed ? C.placeholder : C.green }]}>
                        {won(product.price)}원
                    </Text>
                </View>
            </View>
            {onDelete && (
                <View style={s.rightCol}>
                    <View style={[s.badge, { backgroundColor: badge.bg }]}>
                        {badge.dot && <View style={[s.badgeDot, { backgroundColor: C.green }]} />}
                        <Text style={[s.badgeText, { color: badge.fg }]}>{badge.label}</Text>
                    </View>
                    <TouchableOpacity onPress={handleDelete} activeOpacity={0.7} style={s.deleteBtn}>
                        <Text style={s.deleteText}>삭제</Text>
                    </TouchableOpacity>
                </View>
            )}
        </TouchableOpacity>
    )
}

const styles = () => StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        borderWidth: 1.5,
        borderRadius: 18,
        padding: 13,
    },
    cardDim: {
        opacity: 0.6,
    },
    thumb: {
        width: 64,
        height: 64,
        borderRadius: 14,
        overflow: 'hidden',
    },
    thumbImg: {
        width: '100%',
        height: '100%',
    },
    soldoutOverlay: {
        flex: 1,
        backgroundColor: 'rgba(36,48,24,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    soldoutText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '800',
    },
    body: {
        flex: 1,
        gap: 4,
    },
    top: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 7,
    },
    badgeDot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '700',
    },
    meta: {
        fontSize: 12,
        fontWeight: '500',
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
        fontSize: 15,
        fontWeight: '800',
    },
    chevron: {
        color: '#c3ccb8',
        fontSize: 18,
    },
    rightCol: {
        alignItems: 'center',
        gap: 8,
    },
    deleteBtn: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: '#FEE8E8',
    },
    deleteText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#E05252',
    },
})
