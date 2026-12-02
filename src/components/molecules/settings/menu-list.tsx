import React, { Children } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { Divider } from '@/components/atoms/divider';

export type MenuListProps = Readonly<{
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}>;

export function MenuList({ children, style }: MenuListProps) {
  const items = Children.toArray(children).filter(Boolean);

  return (
    <View style={style}>
      {items.map((child, index) => (
        <View key={(child as React.ReactElement).key ?? index}>
          {child}
          {index < items.length - 1 && <Divider spacing="half" />}
        </View>
      ))}
    </View>
  );
}
