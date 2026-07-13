import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL
const won = (n: number) => n.toLocaleString('ko-KR')

type Product = {
    id: string
    name: string
    description?: string
    originalPrice: number
    discountPrice: number
    stock: number
    expiresAt: string
    imageUrl?: string
    storeId: string
    store: {
        id: string
        name: string
        address?: string
        category?: string
    }
}

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>()
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const router = useRouter()
    const insets = useSafeAreaInsets()

    const [product, setProduct] = useState<Product | null>(null)
    const [qty, setQty] = useState(1)
    const [ordering, setOrdering] = useState(false)
    const [liked, setLiked] = useState(false)

    useEffect(() => {
        fetch(`${API_URL}/products/${id}`)
            .then((r) => r.json())
            .then((p: Product) => {
                setProduct(p)
                getToken().then((token) => {
                    fetch(`${API_URL}/favorites`, {
                        headers: { Authorization: `Bearer ${token}` },
                    })
                        .then((r) => r.json())
                        .then((favs: any[]) => {
                            setLiked(favs.some((f) => f.storeId === p.storeId))
                        })
                        .catch(() => {})
                })
            })
            .catch(() => {})
    }, [id])

    const toggleLike = async () => {
        if (!product) return
        setLiked((v) => !v)
        const token = await getToken()
        fetch(`${API_URL}/favorites/${product.storeId}`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
        }).catch(() => setLiked((v) => !v))
    }

    const discount = product
        ? Math.round((1 - product.discountPrice / product.originalPrice) * 100)
        : 0

    const pickupTime = product
        ? (() => {
            const d = new Date(product.expiresAt)
            const h = d.getHours()
            const m = String(d.getMinutes()).padStart(2, '0')
            const startH = h - 1 < 0 ? 0 : h - 1
            return `오늘 ${startH}:${m} - ${h}:${m} 픽업`
        })()
        : ''

    const handleOrder = async () => {
        setOrdering(true)
        try {
            const token = await getToken()
            const res = await fetch(`${API_URL}/orders`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId: id, quantity: qty }),
            })
            const data = await res.json()
            if (!res.ok) {
                Alert.alert('오류', data.message ?? '예약에 실패했어요')
                return
            }
            Alert.alert('예약 완료', '예약이 완료됐어요!', [
                { text: '확인', onPress: () => router.back() },
            ])
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없어요')
        } finally {
            setOrdering(false)
        }
    }

    if (!product) {
        return (
            <View style={[s.safe, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator color={C.green} />
            </View>
        )
    }

    return (
        <View style={s.safe}>
            <View style={s.imageWrap}>
                {product.imageUrl ? (
                    <Image source={{ uri: product.imageUrl }} style={s.heroImage} />
                ) : (
                    <View style={s.imagePlaceholder}>
                        <Text style={s.placeholderText}>[ photo ]</Text>
                    </View>
                )}

                <TouchableOpacity
                    style={[s.backBtn, { top: insets.top + 12 }]}
                    activeOpacity={0.8}
                    onPress={() => router.back()}
                >
                    <Ionicons name="chevron-back" size={20} color={C.text} />
                </TouchableOpacity>

                <View style={[s.discountBadge, { top: insets.top + 16 }]}>
                    <Text style={s.discountBadgeText}>-{discount}%</Text>
                </View>

                <TouchableOpacity
                    style={[s.heartBtn, { top: insets.top + 12 }]}
                    activeOpacity={0.8}
                    onPress={toggleLike}
                >
                    <Ionicons name={liked ? 'heart' : 'heart-outline'} size={20} color={liked ? C.accent : C.text} />
                </TouchableOpacity>

                <View style={s.leftTag}>
                    <Text style={s.leftTagText}>{product.stock}개 남음</Text>
                </View>
            </View>

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={[s.scroll, { paddingBottom: 100 + insets.bottom }]}
                showsVerticalScrollIndicator={false}
            >
                <Text style={s.productName}>{product.name}</Text>
                <Text style={s.storeMeta}>
                    {product.store.category ?? ''}
                    {product.store.category ? ' · ' : ''}★ 4.8 (312)
                </Text>

                <View style={s.priceRow}>
                    <Text style={s.origin}>{won(product.originalPrice)}원</Text>
                    <Text style={s.price}>{won(product.discountPrice)}원</Text>
                    <View style={s.discountTag}>
                        <Text style={s.discountTagText}>{discount}% 할인</Text>
                    </View>
                </View>

                <View style={s.divider} />

                <View style={s.infoRow}>
                    <Ionicons name="time-outline" size={18} color={C.placeholder} />
                    <View style={{ flex: 1 }}>
                        <Text style={s.infoMain}>{pickupTime}</Text>
                        <Text style={s.infoSub}>방문 시간을 꼭 지켜주세요</Text>
                    </View>
                </View>

                {product.store.address && (
                    <View style={s.infoRow}>
                        <Ionicons name="location-outline" size={18} color={C.placeholder} />
                        <View style={{ flex: 1 }}>
                            <Text style={s.infoMain}>{product.store.address}</Text>
                            <Text style={s.infoSub}>{product.store.name}</Text>
                        </View>
                    </View>
                )}

                {product.description && (
                    <>
                        <View style={s.divider} />
                        <Text style={s.sectionTitle}>구성 안내</Text>
                        <Text style={s.description}>{product.description}</Text>
                    </>
                )}
            </ScrollView>

            <View style={[s.bottomBar, { paddingBottom: insets.bottom + 12 }]}>
                <View style={s.qtyWrap}>
                    <TouchableOpacity
                        style={s.qtyBtn}
                        activeOpacity={0.7}
                        onPress={() => setQty((v) => Math.max(1, v - 1))}
                    >
                        <Text style={s.qtyBtnText}>–</Text>
                    </TouchableOpacity>
                    <Text style={s.qtyValue}>{qty}</Text>
                    <TouchableOpacity
                        style={s.qtyBtn}
                        activeOpacity={0.7}
                        onPress={() => setQty((v) => Math.min(product.stock, v + 1))}
                    >
                        <Text style={s.qtyBtnText}>+</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={[s.orderBtn, ordering && { opacity: 0.7 }]}
                    activeOpacity={0.85}
                    onPress={handleOrder}
                    disabled={ordering}
                >
                    <Text style={s.orderBtnText}>
                        {ordering ? '예약 중...' : `예약하기 ${won(product.discountPrice * qty)}원`}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    imageWrap: {
        height: 280,
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    imagePlaceholder: {
        flex: 1,
        backgroundColor: '#EDE3D8',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 14,
        color: '#C4A98A',
        fontWeight: '600',
    },
    backBtn: {
        position: 'absolute',
        left: 16,
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: 'rgba(255,255,255,0.92)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    discountBadge: {
        position: 'absolute',
        left: 62,
        backgroundColor: C.accent,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
    },
    discountBadgeText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '800',
    },
    heartBtn: {
        position: 'absolute',
        right: 16,
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: 'rgba(255,255,255,0.92)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    leftTag: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        backgroundColor: 'rgba(36,48,24,0.78)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    leftTagText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    scroll: {
        paddingHorizontal: 22,
        paddingTop: 22,
        gap: 6,
    },
    productName: {
        fontSize: 24,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.5,
    },
    storeMeta: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '500',
        marginTop: 4,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 12,
    },
    origin: {
        fontSize: 14,
        color: C.muted,
        textDecorationLine: 'line-through',
    },
    price: {
        fontSize: 24,
        fontWeight: '800',
        color: C.green,
        letterSpacing: -0.5,
    },
    discountTag: {
        backgroundColor: '#FEF0E6',
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 8,
    },
    discountTagText: {
        fontSize: 12,
        fontWeight: '700',
        color: C.accent,
    },
    divider: {
        height: 1,
        backgroundColor: C.border,
        marginVertical: 16,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginBottom: 14,
    },
    infoMain: {
        fontSize: 14,
        fontWeight: '600',
        color: C.text,
    },
    infoSub: {
        fontSize: 12,
        color: C.placeholder,
        marginTop: 2,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: C.text,
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: C.label,
        lineHeight: 22,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 22,
        paddingTop: 14,
        backgroundColor: C.bg,
        borderTopWidth: 1,
        borderTopColor: C.border,
    },
    qtyWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: C.field,
        borderRadius: 14,
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    qtyBtn: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: C.bg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyBtnText: {
        fontSize: 18,
        fontWeight: '700',
        color: C.label,
        lineHeight: 20,
    },
    qtyValue: {
        fontSize: 16,
        fontWeight: '800',
        color: C.text,
        minWidth: 20,
        textAlign: 'center',
    },
    orderBtn: {
        flex: 1,
        backgroundColor: C.green,
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: C.green,
        shadowOpacity: 0.3,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
    },
    orderBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
})
