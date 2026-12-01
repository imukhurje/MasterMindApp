import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import { useNavigation } from '@react-navigation/native';
import { getOrg, setOrg, apiOrg } from '../api/client';

import { COLORS, GRADIENTS } from '../theme/colors';

const RESOLVE_PATH = '/api/org/resolve';

export default function OrgSelect() {
  const navigation = useNavigation();

  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);

  // যদি আগেই org সেট করা থাকে,
  // তাহলে আর OrgSelect দেখাবে না।
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const org = await getOrg();

      if (!cancelled && org?.base_url) {
        navigation?.reset?.({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [navigation]);

  async function onContinue() {
    const orgCode = code.trim();

    if (!orgCode) {
      Alert.alert(
        'Invalid',
        'Please provide Organization code (example: ABC123)',
      );
      return;
    }

    try {
      setBusy(true);

      const res = await apiOrg(RESOLVE_PATH, orgCode);

      if (res.length == 0) {
        Alert.alert('Invalid', 'There are no Organization set.');
        return;
      }

      await setOrg({
        code: res.code || orgCode,
        name: res.name || 'Organization',
        logo_url: res.logo_url || null,
        base_url: res.base_url,
      });

      navigation?.reset?.({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to resolve organization');
    } finally {
      setBusy(false);
    }
  }

  return (
    <LinearGradient
      colors={GRADIENTS.LOGIN}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      locations={[0, 0.5, 1]}
      style={{
        flex: 1,
        padding: 20,
        justifyContent: 'center',
      }}
    >
      {/* Organization Header */}

      <View
        style={{
          alignItems: 'center',
          marginBottom: 22,
        }}
      >
        <Image
          source={require('../../assets/logo.png')}
          style={{
            width: 64,
            height: 64,
            marginBottom: 10,
          }}
          resizeMode="contain"
        />

        <Text
          style={{
            color: COLORS.TEXT,
            fontWeight: '800',
            fontSize: 18,
          }}
        >
          Select Organization
        </Text>

        <Text
          style={{
            color: COLORS.MUTED,
            marginTop: 6,
            textAlign: 'center',
          }}
        >
          Enter your organization code to continue
        </Text>
      </View>

      {/* Organization Selection Card */}

      <View
        style={{
          backgroundColor: COLORS.CARD,
          borderWidth: 1,
          borderColor: COLORS.BORDER_ACCENT,
          borderRadius: 16,
          padding: 16,
        }}
      >
        <Text
          style={{
            color: COLORS.TEXT,
            marginBottom: 8,
          }}
        >
          Organization Code
        </Text>

        <TextInput
          value={code}
          onChangeText={setCode}
          autoCapitalize="characters"
          placeholder="e.g. ABC123"
          placeholderTextColor={COLORS.PLACEHOLDER}
          style={{
            borderWidth: 1,
            borderColor: COLORS.INPUT_BORDER,
            borderRadius: 10,
            padding: 12,
            color: COLORS.TEXT,
            backgroundColor: COLORS.BG,
            marginBottom: 12,
          }}
        />

        <Pressable
          onPress={onContinue}
          disabled={busy}
          style={({ pressed }) => ({
            backgroundColor: busy ? COLORS.CARD_PRESSED : COLORS.ACTION,

            padding: 14,
            borderRadius: 10,
            alignItems: 'center',

            opacity: pressed ? 0.92 : 1,
          })}
        >
          {busy ? (
            <ActivityIndicator color={COLORS.REFRESH_INDICATOR} />
          ) : (
            <Text
              style={{
                color: COLORS.BUTTON_TEXT,
                fontWeight: '700',
              }}
            >
              Continue
            </Text>
          )}
        </Pressable>
      </View>
    </LinearGradient>
  );
}
