// src/screens/Classworks.js
import React, { useCallback, useEffect, useRef, useState, memo } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Alert,
  TextInput,
} from 'react-native';
import { api } from '../../api/client';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../theme/colors';

const { BG, CARD, TEXT, BORDER } = COLORS;
const MUTED = COLORS.TEXT_LIGHT;
const CLASSWORK_CARD = COLORS.CARD_LIGHT;
const CLASSWORK_BORDER = COLORS.BORDER_ACCENT;

const EmojiText = ({ children, size = 22, style }) => (
  <Text
    style={[
      {
        fontSize: size,
        includeFontPadding: false,
        textShadowColor: COLORS.NOTIFICATIONS_EMOJI_SHADOW,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 6,
      },
      style,
    ]}
  >
    {String(children) + '\uFE0F'}
  </Text>
);

const fmtAbsTZ = ts => {
  if (!ts) return '';
  const d = new Date(ts);
  if (Number.isNaN(+d)) return '';
  try {
    return d.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return d.toLocaleString();
  }
};

const Row = memo(({ item, onOpen }) => {
  const title = item?.title || 'Classwork';
  const note = item?.body || '';
  const klass = item?.class_name || '';
  const created = item?.created_at;
  return (
    <Pressable
      onPress={() => onOpen(item)}
      android_ripple={{ color: COLORS.NOTIFICATIONS_RIPPLE }}
      style={({ pressed }) => ({
        backgroundColor: CLASSWORK_CARD,
        borderColor: CLASSWORK_BORDER,
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
        marginHorizontal: 16,
        opacity: pressed ? 0.88 : 1,
      })}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text
            style={{
              color: COLORS.PROFILE_TEXT,
              fontWeight: '800',
              fontSize: 15,
            }}
            numberOfLines={2}
          >
            {title}
          </Text>
        </View>
        {!!klass && (
          <Text
            style={{ color: MUTED, fontWeight: '700', fontSize: 12 }}
            numberOfLines={1}
          >
            {klass}
          </Text>
        )}
      </View>
      {!!note && (
        <Text
          style={{ color: COLORS.FIELD_LABEL, marginTop: 7, lineHeight: 19 }}
          numberOfLines={2}
        >
          {note}
        </Text>
      )}
      <Text style={{ color: COLORS.FIELD_LABEL, marginTop: 12, fontSize: 12 }}>
        <Text style={{ color: COLORS.PROFILE_TEXT, fontWeight: '800' }}>
          Created:{' '}
        </Text>
        {fmtAbsTZ(created)}
      </Text>
    </Pressable>
  );
});

export default function Classworks() {
  const mounted = useRef(true);
  const [busy, setBusy] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [count, setCount] = useState(0);
  const navigation = useNavigation();
  const buildUrl = useCallback(() => '/api/classworks', []);
  const parseResponse = res => {
    const list = Array.isArray(res?.items) ? res.items : [];
    return { list, count: Number(res?.count || list.length || 0) };
  };
  const load = useCallback(async () => {
    try {
      setBusy(true);
      const url = buildUrl();
      const res = await api(url);
      if (!mounted.current) return;
      const { list, count: c } = parseResponse(res);
      setItems(list);
      setCount(c);
    } catch (e) {
      if (mounted.current)
        Alert.alert('Error', e?.message || 'Failed to load classworks');
    } finally {
      if (mounted.current) setBusy(false);
    }
  }, [buildUrl]);
  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      const res = await api(buildUrl());
      if (!mounted.current) return;
      const { list, count: c } = parseResponse(res);
      setItems(list);
      setCount(c);
    } catch (e) {
      if (mounted.current) Alert.alert('Error', e?.message || 'Refresh failed');
    } finally {
      if (mounted.current) setRefreshing(false);
    }
  }, [buildUrl]);
  useEffect(() => {
    mounted.current = true;
    load();
    return () => {
      mounted.current = false;
    };
  }, [load]);
  const filtered = items
    .filter(x => {
      if (!q) return true;
      const hay = `${x?.title ?? ''} ${x?.body ?? ''} ${
        x?.class_name ?? ''
      }`.toLowerCase();
      return hay.includes(q.toLowerCase());
    })
    .sort(
      (a, b) => new Date(b?.created_at || 0) - new Date(a?.created_at || 0),
    );
  if (busy) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: BG,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={COLORS.REFRESH_INDICATOR} />
      </View>
    );
  }
  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, marginBottom: 10 }}>
        <View style={{ marginBottom: 6 }}>
          <Text style={{ color: MUTED, marginTop: 2 }}>
            {count} item{count === 1 ? '' : 's'}
          </Text>
        </View>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search by title, note or class"
          placeholderTextColor={COLORS.PLACEHOLDER}
          style={{
            backgroundColor: CARD,
            color: TEXT,
            borderColor: BORDER,
            borderWidth: 1,
            borderRadius: 10,
            paddingHorizontal: 12,
            paddingVertical: 10,
            marginBottom: 10,
          }}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(it, idx) => String(it?.id ?? idx)}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        contentContainerStyle={{ paddingTop: 6, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <Row
            item={item}
            onOpen={cw =>
              navigation.navigate('ClassworkDetail', { id: cw?.id, cw })
            }
          />
        )}
        refreshControl={
          <RefreshControl
            tintColor={COLORS.REFRESH_INDICATOR}
            colors={[COLORS.REFRESH_INDICATOR]}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        ListEmptyComponent={
          <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
            <View
              style={{
                backgroundColor: CARD,
                borderColor: COLORS.STUDENT_HW_EMPTY_BORDER,
                borderWidth: 1,
                borderStyle: 'dashed',
                borderRadius: 14,
                paddingVertical: 20,
                paddingHorizontal: 16,
                alignItems: 'center',
              }}
            >
              <EmojiText size={26} style={{ marginBottom: 8 }}>
                📚
              </EmojiText>
              <Text style={{ color: TEXT, fontWeight: '700', marginBottom: 4 }}>
                No classworks found.
              </Text>
              <Text style={{ color: MUTED, fontSize: 12, textAlign: 'center' }}>
                Pull down to refresh or try again later.
              </Text>
            </View>
          </View>
        }
      />
    </View>
  );
}
