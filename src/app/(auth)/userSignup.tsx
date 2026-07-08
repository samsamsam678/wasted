import Button from '@/components/ui/button'
import BackButton from '@/components/backButton'
import FormField from '@/components/formField'
import PasswordInput from '@/components/passwordInput'
import { Colors, Palette } from '@/constants/theme'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

const API_URL = process.env.EXPO_PUBLIC_API_URL

export default function SignupPage() {
  const scheme = useColorScheme();
  const router = useRouter();
  const C = Colors[scheme === 'dark' ? 'dark' : 'light']
  const s = styles(C)

  const [id, setId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!id || !email || !password || !passwordConfirm) {
      Alert.alert('알림', '모든 항목을 입력해주세요')
      return
    }
    if (password !== passwordConfirm) {
      Alert.alert('알림', '비밀번호가 일치하지 않습니다')
      return
    }
    if (password.length < 8) {
      Alert.alert('알림', '비밀번호는 8자 이상이어야 합니다')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: id, email, password, role: 'USER' }),
      })
      const data = await res.json()
      if (!res.ok) {
        Alert.alert('회원가입 실패', data.message)
        return
      }
      Alert.alert('완료', '회원가입이 완료됐어요!', [
        { text: '로그인하기', onPress: () => router.replace('/(auth)/userLogin' as any) }
      ])
    } catch {
      Alert.alert('오류', '서버에 연결할 수 없습니다')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={s.container}>
      <BackButton />

      <View style={s.heading}>
        <Text style={s.title}>반가워요!{'\n'}계정을 만들어 볼까요</Text>
        <Text style={s.subtitle}>버려지는 음식을 함께 줄여요</Text>
      </View>

      <View style={s.form}>
        <FormField label="아이디" value={id} onChangeText={setId} placeholder="아이디를 입력해주세요." />
        <FormField label="이메일" value={email} onChangeText={setEmail} placeholder="hello@wasted.kr" keyboardType="email-address" autoCapitalize="none" />
        <PasswordInput label="비밀번호" value={password} onChangeText={setPassword} placeholder="8자 이상 입력" />
        <PasswordInput label="비밀번호 확인" value={passwordConfirm} onChangeText={setPasswordConfirm} placeholder="다시 한번 입력" />
      </View>

      <Button label={loading ? '처리 중...' : '회원가입'} onPress={handleSignup} C={C} />

      <TouchableOpacity onPress={() => router.replace('/(auth)/userLogin')}>
        <Text style={s.signinText}>이미 계정이 있으신가요?
          <Text style={s.signinLink}>로그인</Text>
        </Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = (C: Palette) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  heading: {
    marginTop: 14,
    gap: 8,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.8,
    color: C.text,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 14,
    color: C.muted,
    fontWeight: '500',
  },
  form: {
    gap: 13,
    marginTop: 26,
  },
  signin: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 30,
    paddingTop: 8
  },
  signinText: {
    fontSize: 14,
    color: C.muted,
    textAlign: 'center',
    marginTop: 16,
  },
  signinLink: {
    fontSize: 14,
    color: C.accent,
    fontWeight: '700'
  },
})
