import { Colors } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { useColorScheme } from 'react-native'

export default function StoreLayout() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: C.green,
                tabBarInactiveTintColor: C.placeholder,
                tabBarStyle: {
                    backgroundColor: C.bg,
                    borderTopColor: C.border,
                    borderTopWidth: 1,
                    height: 78,
                    paddingTop: 10,
                    paddingBottom: 26,
                },
                tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: '홈',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? 'home' : 'home-outline'} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="orders"
                options={{
                    title: '예약',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? 'receipt' : 'receipt-outline'} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="products"
                options={{
                    title: '상품',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? 'basket' : 'basket-outline'} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="sales"
                options={{
                    title: '매출',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? 'bar-chart' : 'bar-chart-outline'} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="store"
                options={{
                    title: '내 가게',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons name={focused ? 'person' : 'person-outline'} size={22} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="addProduct"
                options={{ href: null }}
            />
            <Tabs.Screen
                name="salesDay"
                options={{ href: null }}
            />
            <Tabs.Screen
                name="salesWeek"
                options={{ href: null }}
            />
            <Tabs.Screen
                name="salesMonth"
                options={{ href: null }}
            />
        </Tabs>
    )
}
