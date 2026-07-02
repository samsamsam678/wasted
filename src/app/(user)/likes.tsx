import CategoryFilter from '@/components/categoryFilter'
import FavoriteCard, { Fav } from '@/components/favoriteCard'
import { Colors, Palette } from '@/constants/theme'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'

const FILTERS = ['전체', '픽업 가능', '베이커리', '카페']

const FAVORITES: Fav[] = [
    { id: 'f1', name: '파리지엔 베이커리', category: '베이커리', distance: '0.3km', rating: 4.7, discount: 55, price: 5900, status: 'available', statusLabel: '지금 픽업 가능' },
    { id: 'f2', name: '데일리 샐러드', category: '샐러드', distance: '0.8km', rating: 4.6, discount: 40, price: 5700, status: 'available', statusLabel: '지금 픽업 가능' },
    { id: 'f3', name: '오월의 종', category: '베이커리', distance: '0.4km', rating: 4.8, discount: 35, price: 6000, status: 'soon', statusLabel: '오늘 20:00 오픈' },
    { id: 'f4', name: '스시 카운터', category: '일식', distance: '1.1km', rating: 4.9, discount: 60, price: 8800, status: 'soldout', statusLabel: '오늘 마감' },
    { id: 'f5', name: '모닝 커피로스터', category: '카페', distance: '0.5km', rating: 4.5, discount: 45, price: 3300, status: 'available', statusLabel: '지금 픽업 가능' },
]

export default function LikesScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const [filter, setFilter] = useState('전체')
    const [favorites, setFavorites] = useState(FAVORITES)

    const visible = favorites.filter((f) => {
        if (filter === '전체') return true
        if (filter === '픽업 가능') return f.status === 'available'
        return f.category === filter
    })

    const toggleLike = (id: string) =>
        setFavorites((list) => list.filter((f) => f.id !== id))

    return (
        <View style={s.safe}>
            <View style={s.header}>
                <View style={s.titleRow}>
                    <Text style={s.title}>찜한 가게</Text>
                    <Text style={s.count}>{favorites.length}곳</Text>
                </View>
                <CategoryFilter categories={FILTERS} active={filter} onSelect={setFilter} C={C} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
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
