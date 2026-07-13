import CategoryFilter from '@/components/categoryFilter'
import ClosingCard, { Deal } from '@/components/closingCard'
import NearbyCard from '@/components/nearCard'
import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { Ionicons } from '@expo/vector-icons'
import * as Location from 'expo-location'
import { useFocusEffect, useRouter } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

const CATEGORIES = ['전체', '베이커리', '카페', '한식', '샐러드', '마트']

function haversine(lat1: number, lng1: number, lat2: number, lng2: number) {
    const R = 6371000
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function formatDistance(m: number) {
    return m < 1000 ? `${Math.round(m / 10) * 10}m` : `${(m / 1000).toFixed(1)}km`
}

function mapProduct(p: any): Deal {
    const discount = Math.round((1 - p.discountPrice / p.originalPrice) * 100)
    const expires = new Date(p.expiresAt)
    const pickup = `오늘 ${expires.getHours()}:${String(expires.getMinutes()).padStart(2, '0')} 픽업`
    return {
        id: p.id,
        name: p.store?.name ?? p.name,
        category: p.store?.category ?? '',
        distance: '',
        pickup,
        rating: 0,
        discount,
        origin: p.originalPrice,
        price: p.discountPrice,
        left: p.stock,
        liked: false,
        imageUrl: p.imageUrl ?? undefined,
    }
}

function mapStore(s: any, userLat?: number, userLng?: number): Deal {
    const products: any[] = s.products ?? []
    const best = products.sort((a, b) => {
        const da = Math.round((1 - a.discountPrice / a.originalPrice) * 100)
        const db = Math.round((1 - b.discountPrice / b.originalPrice) * 100)
        return db - da
    })[0]
    const discount = best ? Math.round((1 - best.discountPrice / best.originalPrice) * 100) : 0
    const expires = best ? new Date(best.expiresAt) : null
    const pickup = expires ? `오늘 ${expires.getHours()}:${String(expires.getMinutes()).padStart(2, '0')} 픽업` : '픽업 정보 없음'
    const dist = (userLat && userLng && s.lat && s.lng)
        ? formatDistance(haversine(userLat, userLng, s.lat, s.lng))
        : ''
    return {
        id: s.id,
        name: s.name,
        category: '',
        distance: dist,
        pickup,
        rating: 0,
        discount,
        origin: best?.originalPrice ?? 0,
        price: best?.discountPrice ?? 0,
        left: products.reduce((sum: number, p: any) => sum + p.stock, 0),
        liked: false,
        productId: best?.id,
    }
}

export default function HomeScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const insets = useSafeAreaInsets()

    const router = useRouter()
    const [active, setActive] = useState('전체')
    const [address, setAddress] = useState('위치 불러오는 중...')
    const [products, setProducts] = useState<Deal[]>([])
    const [nearby, setNearby] = useState<Deal[]>([])
    const [likedStoreIds, setLikedStoreIds] = useState<Set<string>>(new Set())
    const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null)
    const [loading, setLoading] = useState(true)

    useFocusEffect(useCallback(() => {
        fetch(`${API_URL}/products`)
            .then((r) => r.json())
            .then((data) => setProducts(data.map(mapProduct)))
            .catch(() => {})
            .finally(() => setLoading(false))
        getToken().then((token) => {
            if (!token) return
            fetch(`${API_URL}/favorites`, { headers: { Authorization: `Bearer ${token}` } })
                .then((r) => r.json())
                .then((favs: any[]) => setLikedStoreIds(new Set(favs.map((f) => f.storeId))))
                .catch(() => {})
        })
    }, []))

    useEffect(() => {
        Location.requestForegroundPermissionsAsync().then(({ status }) => {
            if (status !== 'granted') {
                fetchStores(undefined, undefined)
                return
            }
            Location.getCurrentPositionAsync().then(async (loc) => {
                const { latitude, longitude } = loc.coords
                setUserCoords({ lat: latitude, lng: longitude })
                const result = await Location.reverseGeocodeAsync(loc.coords)
                if (result[0]) setAddress(result[0].district ?? result[0].city ?? '알 수 없음')
                fetchStores(latitude, longitude)
            }).catch(() => fetchStores(undefined, undefined))
        }).catch(() => fetchStores(undefined, undefined))
    }, [])

    const fetchStores = (userLat?: number, userLng?: number) => {
        fetch(`${API_URL}/stores`)
            .then((r) => r.json())
            .then((data: any[]) => {
                const mapped = data
                    .filter((s: any) => !s.isClosed)
                    .map((s: any) => mapStore(s, userLat, userLng))
                    .sort((a, b) => {
                        const da = parseFloat(a.distance) || 9999
                        const db = parseFloat(b.distance) || 9999
                        return da - db
                    })
                setNearby(mapped)
            })
            .catch(() => {})
    }

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <View style={s.headerRow}>
                    <TouchableOpacity style={s.location} activeOpacity={0.7}>
                        <Text style={s.locationLabel}>픽업 위치</Text>
                        <View style={s.locationRow}>
                            <Text style={s.locationName}>{address}</Text>
                            <Text style={s.caret}>▾</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={s.bell} activeOpacity={0.7}>
                        <Ionicons name="notifications-outline" size={22} color={C.text} />
                        <View style={s.dot} />
                    </TouchableOpacity>
                </View>
                <View style={s.search}>
                    <Ionicons name="search-outline" size={18} color={C.placeholder} />
                    <TextInput
                        style={s.searchInput}
                        placeholder="가게, 메뉴를 검색해보세요"
                        placeholderTextColor={C.placeholder}
                    />
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 18 }}>
                <CategoryFilter categories={CATEGORIES} active={active} onSelect={setActive} C={C} />

                <View style={s.section}>
                    <View style={s.sectionHead}>
                        <View style={s.sectionTitleRow}>
                            <View style={s.accentDot} />
                            <Text style={s.sectionTitle}>마감 임박</Text>
                        </View>
                        <Text style={s.more}>더보기</Text>
                    </View>

                    <FlatList
                        data={products.slice(0, 5)}
                        keyExtractor={(d) => d.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 22, gap: 13 }}
                        renderItem={({ item }) => (
                            <ClosingCard
                                deal={item}
                                C={C}
                                onPress={() => router.push({ pathname: '/productDetail', params: { id: item.id } } as any)}
                            />
                        )}
                        ListEmptyComponent={
                            <Text style={{ color: C.muted, paddingHorizontal: 22 }}>
                                {loading ? '불러오는 중...' : '등록된 상품이 없어요'}
                            </Text>
                        }
                    />
                </View>

                <View style={s.section}>
                    <Text style={[s.sectionTitle, { paddingHorizontal: 22 }]}>내 주변 가게</Text>
                    <View style={s.list}>
                        {nearby.length === 0 && !loading && (
                            <Text style={{ color: C.muted }}>주변 가게가 없어요</Text>
                        )}
                        {nearby.map((item) => (
                            <NearbyCard
                                key={item.id}
                                deal={{ ...item, liked: likedStoreIds.has(item.id) }}
                                C={C}
                                onPress={item.productId
                                    ? () => router.push({ pathname: '/productDetail', params: { id: item.productId } } as any)
                                    : undefined
                                }
                                onToggleLike={async () => {
                                    const token = await getToken()
                                    setLikedStoreIds((prev) => {
                                        const next = new Set(prev)
                                        next.has(item.id) ? next.delete(item.id) : next.add(item.id)
                                        return next
                                    })
                                    fetch(`${API_URL}/favorites/${item.id}`, {
                                        method: 'POST',
                                        headers: { Authorization: `Bearer ${token}` },
                                    }).catch(() => {})
                                }}
                            />
                        ))}
                    </View>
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
    header: {
        paddingHorizontal: 22,
        paddingTop: 6,
        paddingBottom: 14,
        gap: 14,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    location: {
        gap: 2,
    },
    locationLabel: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '600',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    locationName: {
        fontSize: 18,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
    },
    caret: {
        fontSize: 12,
        color: C.green,
    },
    bell: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: C.field,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dot: {
        position: 'absolute',
        top: 9,
        right: 11,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: C.accent,
        borderWidth: 2,
        borderColor: C.field,
    },
    search: {
        backgroundColor: C.field,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 15,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    searchIcon: {
        fontSize: 14,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 13,
        fontSize: 14,
        color: C.text,
    },
    section: {
        marginTop: 24,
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
        gap: 7,
    },
    accentDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: C.accent,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.4,
    },
    more: {
        fontSize: 13,
        color: C.placeholder,
        fontWeight: '600',
    },
    list: {
        paddingHorizontal: 22,
        gap: 14,
    },
})
