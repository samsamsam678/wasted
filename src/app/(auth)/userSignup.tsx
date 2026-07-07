import Button from '@/components/ui/button';
import { Colors, Palette } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';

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
  const [showPw, setShowPw] = useState(false);
  const [showPwConfirm, setShowPwConfirm] = useState(false);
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
      <View style={s.backRow}>
        <TouchableOpacity style={s.backBtn} activeOpacity={0.7} onPress={() => router.back()} >
          <Ionicons name="chevron-back" size={24} color={C.text} />
        </TouchableOpacity>
      </View>

      <View style={s.heading}>
        <Text style={s.title}>반가워요!{'\n'}계정을 만들어 볼까요</Text>
        <Text style={s.subtitle}>버려지는 음식을 함께 줄여요</Text>
      </View>

      <View style={s.form}>
        <View style={s.fieldGroup}>
          <Text style={s.label}>아이디</Text>
          <TextInput
            style={s.input}
            placeholder="아이디를 입력해주세요."
            placeholderTextColor={C.placeholder}
            value={id}
            onChangeText={setId}
          />
        </View>

        <View style={s.fieldGroup}>
          <Text style={s.label}>이메일</Text>
          <TextInput
            style={s.input}
            placeholder="hello@wasted.kr"
            placeholderTextColor={C.placeholder}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={s.fieldGroup}>
          <Text style={s.label}>비밀번호</Text>
          <View style={s.pwRow}>
            <TextInput
              style={s.pwInput}
              placeholder="8자 이상 입력"
              placeholderTextColor={C.placeholder}
              secureTextEntry={!showPw}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPw((v) => !v)}>
              <Text style={s.pwToggle}>{showPw ? '숨기기' : '보기'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={s.fieldGroup}>
          <Text style={s.label}>비밀번호 확인</Text>
          <View style={s.pwRow}>
            <TextInput
              style={s.pwInput}
              placeholder="다시 한번 입력"
              placeholderTextColor={C.placeholder}
              secureTextEntry={!showPwConfirm}
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
            />
            <TouchableOpacity onPress={() => setShowPwConfirm((v) => !v)}>
              <Text style={s.pwToggle}>{showPwConfirm ? '숨기기' : '보기'}</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  backRow: {
    alignItems: 'flex-start',
    paddingTop: 6,
    marginLeft: -12,
  },
  backBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: C.field,
    justifyContent: 'center',
    alignItems: 'center',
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
  fieldGroup: {
    gap: 7,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: C.label,
    paddingLeft: 4,
  },
  input: {
    backgroundColor: C.field,
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 18,
    fontSize: 15,
    color: C.text,
  },
  pwRow: {
    backgroundColor: C.field,
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pwInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 15,
    color: C.text
  },
  pwToggle:
  {
    fontSize: 13,
    color: C.placeholder,
    fontWeight: '500'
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
