import { Colors } from '@/constants/theme'
import { Text, useColorScheme } from 'react-native'

export default function EmptyState({ message }: { message: string }) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    return <Text style={{ color: C.muted }}>{message}</Text>
}
