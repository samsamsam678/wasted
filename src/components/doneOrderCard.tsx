import { Palette } from '@/constants/theme'
import { Alert, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useState } from 'react'
import { getToken } from '@/lib/auth'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export type DoneOrder = {
    id: string
    store: string
    menu: string
    date: string
    month: string
    origin: number
    price: number
    createdAt: string
    hasReview: boolean
}

const won = (n: number) => n.toLocaleString('ko-KR')

export default function DoneOrderCard({ order, C, onReviewed }: { order: DoneOrder; C: Palette; onReviewed?: (id: string) => void }) {
    const s = styles(C)
    const [modalVisible, setModalVisible] = useState(false)
    const [rating, setRating] = useState(5)
    const [content, setContent] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const withinThreeDays = !order.hasReview && (Date.now() - new Date(order.createdAt).getTime()) < 3 * 24 * 60 * 60 * 1000

    const submitReview = async () => {
        setSubmitting(true)
        try {
            const token = await getToken()
            const res = await fetch(`${API_URL}/reviews`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId: order.id, rating, content }),
            })
            const data = await res.json()
            if (!res.ok) { Alert.alert('오류', data.message ?? '리뷰 저장에 실패했어요'); return }
            setModalVisible(false)
            onReviewed?.(order.id)
        } catch {
            Alert.alert('오류', '서버에 연결할 수 없어요')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <>
            <View style={s.row}>
                <View style={s.thumb} />
                <View style={{ flex: 1, gap: 4 }}>
                    <View style={s.top}>
                        <Text style={s.name}>{order.store}</Text>
                        <Text style={s.date}>{order.date}</Text>
                    </View>
                    <Text style={s.menu}>{order.menu}</Text>
                    <View style={s.bottom}>
                        <View style={s.priceRow}>
                            <Text style={s.origin}>{won(order.origin)}</Text>
                            <Text style={s.price}>{won(order.price)}원</Text>
                        </View>
                        {withinThreeDays ? (
                            <TouchableOpacity style={s.reviewBtn} activeOpacity={0.7} onPress={() => setModalVisible(true)}>
                                <Text style={s.reviewText}>리뷰 쓰기</Text>
                            </TouchableOpacity>
                        ) : order.hasReview ? (
                            <View style={s.doneBtn}>
                                <Text style={s.doneText}>리뷰 완료</Text>
                            </View>
                        ) : (
                            <TouchableOpacity style={s.reorderBtn} activeOpacity={0.7}>
                                <Text style={s.reorderText}>재주문</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={s.overlay}>
                    <View style={s.sheet}>
                        <Text style={s.sheetTitle}>{order.store} 리뷰</Text>
                        <Text style={s.sheetSub}>{order.menu}</Text>

                        <View style={s.stars}>
                            {[1, 2, 3, 4, 5].map((n) => (
                                <TouchableOpacity key={n} onPress={() => setRating(n)} activeOpacity={0.7}>
                                    <Text style={{ fontSize: 36, opacity: n <= rating ? 1 : 0.25 }}>⭐</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TextInput
                            style={[s.input, { color: C.text, backgroundColor: C.field, borderColor: C.border }]}
                            placeholder="어떠셨나요? (선택)"
                            placeholderTextColor={C.placeholder}
                            multiline
                            value={content}
                            onChangeText={setContent}
                        />

                        <View style={s.btnRow}>
                            <TouchableOpacity style={s.cancelBtn} activeOpacity={0.7} onPress={() => setModalVisible(false)}>
                                <Text style={[s.cancelText, { color: C.placeholder }]}>취소</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[s.submitBtn, { backgroundColor: C.green }]} activeOpacity={0.85} onPress={submitReview} disabled={submitting}>
                                <Text style={s.submitText}>{submitting ? '저장 중...' : '등록'}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: 14,
        alignItems: 'center',
        padding: 2,
    },
    thumb: {
        width: 62,
        height: 62,
        borderRadius: 15,
        backgroundColor: C.field,
    },
    top: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
        color: C.text,
    },
    date: {
        fontSize: 12,
        color: '#a3ad96',
        fontWeight: '600',
    },
    menu: {
        fontSize: 12,
        color: C.placeholder,
        fontWeight: '500',
    },
    bottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
        fontSize: 14,
        fontWeight: '800',
        color: C.label,
    },
    reorderBtn: {
        backgroundColor: '#EAF3E1',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    reorderText: {
        fontSize: 12,
        fontWeight: '700',
        color: C.green,
    },
    reviewBtn: {
        backgroundColor: C.green,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    reviewText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
    doneBtn: {
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: C.field,
    },
    doneText: {
        fontSize: 12,
        fontWeight: '600',
        color: C.placeholder,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        gap: 14,
    },
    sheetTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1a1a1a',
        letterSpacing: -0.4,
    },
    sheetSub: {
        fontSize: 13,
        color: '#8a9680',
        fontWeight: '500',
        marginTop: -8,
    },
    stars: {
        flexDirection: 'row',
        gap: 4,
        justifyContent: 'center',
        paddingVertical: 4,
    },
    input: {
        borderWidth: 1.5,
        borderRadius: 14,
        padding: 14,
        fontSize: 14,
        height: 90,
        textAlignVertical: 'top',
    },
    btnRow: {
        flexDirection: 'row',
        gap: 10,
    },
    cancelBtn: {
        flex: 1,
        paddingVertical: 14,
        alignItems: 'center',
        borderRadius: 12,
        backgroundColor: '#f2f4ee',
    },
    cancelText: {
        fontSize: 15,
        fontWeight: '600',
    },
    submitBtn: {
        flex: 2,
        paddingVertical: 14,
        alignItems: 'center',
        borderRadius: 12,
    },
    submitText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#fff',
    },
})
