import React from 'react';

import { Modal, Pressable, Text, View } from 'react-native';

import { Calendar } from 'react-native-calendars';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import styles, { COLORS } from './DatePickerModal.styles';

export default function DatePickerModal({
  visible,
  title = 'Select Date',
  subtitle,
  selectedDate,
  minDate,
  maxDate,
  onClose,
  onDayPress,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.calendarBackdrop}>
        <View style={styles.calendarModal}>
          <View style={styles.calendarHeader}>
            <View style={styles.headerText}>
              <Text style={styles.calendarTitle}>{title}</Text>

              {!!subtitle && (
                <Text style={styles.calendarSubtitle}>{subtitle}</Text>
              )}
            </View>

            <Pressable onPress={onClose} style={styles.calendarClose}>
              <MaterialCommunityIcons
                name="close"
                size={22}
                color={COLORS.BUTTON_TEXT}
              />
            </Pressable>
          </View>

          <Calendar
            current={selectedDate}
            minDate={minDate}
            maxDate={maxDate}
            onDayPress={onDayPress}
            markedDates={
              selectedDate
                ? {
                    [selectedDate]: {
                      selected: true,
                      selectedColor: COLORS.MGMT_PRIMARY,
                      selectedTextColor: COLORS.BUTTON_TEXT,
                    },
                  }
                : {}
            }
            enableSwipeMonths
            theme={{
              calendarBackground: COLORS.MGMT_CARD_DARK,

              textSectionTitleColor: COLORS.MGMT_MUTED,

              selectedDayBackgroundColor: COLORS.MGMT_PRIMARY,
              selectedDayTextColor: COLORS.BUTTON_TEXT,

              todayTextColor: COLORS.MGMT_ACCENT,

              dayTextColor: COLORS.MGMT_TEXT,

              textDisabledColor: COLORS.ACCOUNTS_CALENDAR_DISABLED,

              monthTextColor: COLORS.MGMT_TEXT,

              arrowColor: COLORS.MGMT_ACCENT,

              textDayFontWeight: '600',
              textMonthFontWeight: '900',
              textDayHeaderFontWeight: '700',
            }}
          />
        </View>
      </View>
    </Modal>
  );
}
