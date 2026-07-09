import CategoryFilter from '@/components/categoryFilter'
import EmptyState from '@/components/emptyState'
import FavoriteCard, { Fav, FavStatus } from '@/components/favoriteCard'
import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

const FILTERS = ['전체', '픽업 가능', '베이커리', '카페']

function mapFavorite(fav: any): Fav {
    const products: any[] = fav.store?.products ?? []
    const hasStock = products.some((p: any) => p.stock > 0)
    const status: FavStatus = hasStock ? 'available' : 'soldout'
    const statusLabel = hasStock ? '지금 픽업 가능' : '오늘 마감'
    const cheapest = products.reduce(
        (min: any, p: any) => (!min || p.discountPrice < min.discountPrice ? p : min),
        null
    )
    const discount = cheapest
        ? Math.round((1 - cheapest.discountPrice / cheapest.originalPrice) * 100)
        : 0
    return {
        id: fav.storeId,
        name: fav.store?.name ?? '',
        category: fav.store?.category ?? '',
        distance: '',
        rating: 0,
        discount,
        price: cheapest?.discountPrice ?? 0,
        status,
        statusLabel,
    }
}

export default function LikesScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const insets = useSafeAreaInsets()

    const [filter, setFilter] = useState('전체')
    const [favorites, setFavorites] = useState<Fav[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getToken().then((token) => {
            fetch(`${API_URL}/favorites`, {
                headers: { Authorization: `Bearer ${token}` },
            })
                .then((r) => r.json())
                .then((data) => setFavorites(data.map(mapFavorite)))
                .catch(() => {})
                .finally(() => setLoading(false))
        })
    }, [])

    const visible = favorites.filter((f) => {
        if (filter === '전체') return true
        if (filter === '픽업 가능') return f.status === 'available'
        return f.category === filter
    })

    const toggleLike = (storeId: string) => {
        setFavorites((list) => list.filter((f) => f.id !== storeId))
        getToken().then((token) => {
            fetch(`${API_URL}/favorites/${storeId}`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
            }).catch(() => {})
        })
    }

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <View style={s.titleRow}>
                    <Text style={s.title}>찜한 가게</Text>
                    <Text style={s.count}>{favorites.length}곳</Text>
                </View>
                <CategoryFilter categories={FILTERS} active={filter} onSelect={setFilter} C={C} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
                {visible.length === 0 && !loading && (
                    <EmptyState message="찜한 가게가 없어요" />
                )}
                {visible.map((item) => (
                    <FavoriteCard key={item.id} fav={item} C={C} onToggle={() => toggleLike(item.id)} />
                ))}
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
        paddingTop: 8,
        paddingBottom: 14,
        gap: 16,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.6,
    },
    count: {
        fontSize: 14,
        color: C.placeholder,
        fontWeight: '600',
    },
    list: {
        paddingHorizontal: 22,
        paddingBottom: 18,
        gap: 16,
    },
})
