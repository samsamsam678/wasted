import CategoryFilter from '@/components/categoryFilter'
import ClosingCard, { Deal } from '@/components/closingCard'
import NearbyCard from '@/components/nearCard'
import { Colors, Palette } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import * as Location from 'expo-location'
import { useEffect, useState } from 'react'
import { FlatList, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'

const CATEGORIES = ['전체', '베이커리', '카페', '한식', '샐러드', '마트']

const CLOSING: Deal[] = [
    { id: 'c1', name: '파리지엔 베이커리', category: '베이커리', distance: '0.3km', pickup: '오늘 20:30–21:30', rating: 4.7, discount: 55, origin: 13000, price: 5900, left: 2, liked: false },
    { id: 'c2', name: '그린 샐러드랩', category: '샐러드', distance: '0.6km', pickup: '오늘 21:00–22:00', rating: 4.5, discount: 40, origin: 9500, price: 5700, left: 5, liked: false },
]

const NEARBY: Deal[] = [
    { id: 'n1', name: '오월의 종', category: '베이커리', distance: '0.4km', pickup: '오늘 20:00 픽업', rating: 4.8, discount: 50, origin: 12000, price: 6000, left: 3, liked: false },
    { id: 'n2', name: '데일리 샐러드', category: '샐러드', distance: '0.8km', pickup: '오늘 21:30 픽업', rating: 4.6, discount: 35, origin: 8800, price: 5700, left: 4, liked: true },
    { id: 'n3', name: '스시 카운터', category: '일식', distance: '1.1km', pickup: '오늘 21:00 픽업', rating: 4.9, discount: 60, origin: 22000, price: 8800, left: 1, liked: false },
]

export default function HomeScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    const [active, setActive] = useState('전체')
    const [address, setAddress] = useState('위치 불러오는 중...')

    useEffect(() => {
        if (Platform.OS === 'web') {
            navigator.geolocation.getCurrentPosition(async (pos) => {
                const { latitude, longitude } = pos.coords
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=ko`
                )
                const data = await res.json()
                const addr = data.address
                setAddress(addr.suburb ?? addr.city_district ?? addr.city ?? '알 수 없음')
            })
            return
        }

        Location.requestForegroundPermissionsAsync().then(({ status }) => {
            if (status !== 'granted') return
            Location.getCurrentPositionAsync().then(async (loc) => {
                const result = await Location.reverseGeocodeAsync(loc.coords)
                if (result[0]) {
                    setAddress(result[0].district ?? result[0].city ?? '알 수 없음')
                }
            })
        })
    }, [])

    return (
        <View style={s.safe}>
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
                        data={CLOSING}
                        keyExtractor={(d) => d.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 22, gap: 13 }}
                        renderItem={({ item }) => <ClosingCard deal={item} C={C} />}
                    />
                </View>

                <View style={s.section}>
                    <Text style={[s.sectionTitle, { paddingHorizontal: 22 }]}>내 주변 가게</Text>
                    <View style={s.list}>
                        {NEARBY.map((item) => (
                            <NearbyCard key={item.id} deal={item} C={C} />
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
