import StoreOrderCard, { Reservation, ReservationStatus } from '@/components/storeOrderCard'
import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

function formatTime(dateStr: string) {
    const d = new Date(dateStr)
    return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

function mapOrder(o: any): Reservation | null {
    const statusMap: Record<string, ReservationStatus> = {
        PENDING: 'waiting',
        CONFIRMED: 'confirmed',
        COMPLETED: 'done',
    }
    const status = statusMap[o.status]
    if (!status) return null
    return {
        id: o.id,
        customer: o.user?.name ?? '고객',
        pickupTime: formatTime(o.product?.expiresAt ?? new Date().toISOString()),
        product: o.product?.name ?? '상품',
        qty: o.quantity,
        price: (o.product?.discountPrice ?? 0) * o.quantity,
        status,
    }
}

const FILTERS: { key: 'all' | ReservationStatus; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'waiting', label: '대기' },
    { key: 'confirmed', label: '확정' },
    { key: 'done', label: '완료' },
]

export default function StoreOrdersScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const insets = useSafeAreaInsets()

    const [reservations, setReservations] = useState<Reservation[]>([])
    const [filter, setFilter] = useState<'all' | ReservationStatus>('all')

    const fetchOrders = async () => {
        const token = await getToken()
        const res = await fetch(`${API_URL}/orders/store`, {
            headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        setReservations(data.map(mapOrder).filter(Boolean) as Reservation[])
    }

    useEffect(() => { fetchOrders() }, [])

    const patchStatus = async (id: string, status: string) => {
        const token = await getToken()
        await fetch(`${API_URL}/orders/${id}/status`, {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        })
    }

    const accept = async (id: string) => {
        setReservations((list) => list.map((r) => r.id === id ? { ...r, status: 'confirmed' } : r))
        await patchStatus(id, 'CONFIRMED')
    }

    const reject = async (id: string) => {
        setReservations((list) => list.filter((r) => r.id !== id))
        await patchStatus(id, 'CANCELLED')
    }

    const counts = {
        all: reservations.length,
        waiting: reservations.filter((r) => r.status === 'waiting').length,
        confirmed: reservations.filter((r) => r.status === 'confirmed').length,
        done: reservations.filter((r) => r.status === 'done').length,
    }

    const visible = filter === 'all' ? reservations : reservations.filter((r) => r.status === filter)

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <Text style={s.title}>예약 관리</Text>
                {counts.waiting > 0 && (
                    <View style={s.newBadge}>
                        <View style={s.newDot} />
                        <Text style={s.newText}>신규 {counts.waiting}</Text>
                    </View>
                )}
            </View>

            <View style={s.filterRow}>
                {FILTERS.map((f) => {
                    const on = f.key === filter
                    return (
                        <TouchableOpacity
                            key={f.key}
                            activeOpacity={0.8}
                            onPress={() => setFilter(f.key)}
                            style={[s.chip, on ? s.chipOn : s.chipOff]}
                        >
                            <Text style={[s.chipText, on ? s.chipTextOn : s.chipTextOff]}>
                                {f.label} {counts[f.key]}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
                {visible.length === 0 && (
                    <Text style={s.empty}>예약이 없어요</Text>
                )}
                {visible.map((r) => (
                    <StoreOrderCard
                        key={r.id}
                        reservation={r}
                        onAccept={() => accept(r.id)}
                        onReject={() => reject(r.id)}
                    />
                ))}
            </ScrollView>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.bg },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 22,
        paddingTop: 8,
    },
    title: { fontSize: 24, fontWeight: '800', color: C.text, letterSpacing: -0.6 },
    newBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: '#EAF3E1',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    newDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#4F9E2F' },
    newText: { fontSize: 13, fontWeight: '700', color: '#4F9E2F' },
    filterRow: {
        flexDirection: 'row',
        gap: 9,
        paddingHorizontal: 22,
        paddingTop: 16,
        paddingBottom: 4,
    },
    chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10 },
    chipOn: { backgroundColor: C.green },
    chipOff: { backgroundColor: C.field },
    chipText: { fontSize: 13, fontWeight: '600' },
    chipTextOn: { color: '#fff', fontWeight: '700' },
    chipTextOff: { color: C.label },
    list: { paddingHorizontal: 22, paddingTop: 16, paddingBottom: 18, gap: 13 },
    empty: { textAlign: 'center', color: C.placeholder, marginTop: 40, fontSize: 14 },
})
