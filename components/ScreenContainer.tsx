import React from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';

type Props = {
  children: React.ReactNode;
};

export default function ScreenContainer({ children }: Props) {
  const { width } = useWindowDimensions();

  const horizontalPadding = width >= 768 ? 24 : 16;
  const verticalPadding = width >= 768 ? 20 : 16;
  const maxWidth = 720;
  const useCard = Platform.OS === 'web' && width >= 900;

  return (
    <View style={styles.page}>
      <View
        style={[
          styles.container,
          {
            paddingHorizontal: horizontalPadding,
            paddingVertical: verticalPadding,
            maxWidth,
          },
          useCard && styles.webCard,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
  },
  webCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e9e9e9',
  },
});


