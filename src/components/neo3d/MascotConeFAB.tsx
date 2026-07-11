/**
 * MARKIR Mascot — 3D claymorphic orange traffic cone with marine blue ring
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { neo3d, clayShadow } from '../../theme/neo3d';

interface MascotConeFABProps {
  size?: number;
}

export const MascotConeFAB: React.FC<MascotConeFABProps> = ({ size = 68 }) => {
  const ringSize = size;
  const coneHeight = size * 0.42;
  const coneWidth = size * 0.36;

  return (
    <View style={[styles.outerShell, clayShadow.fab, { width: ringSize, height: ringSize, borderRadius: ringSize / 2 }]}>
      <View style={[styles.metallicRing, { width: ringSize - 6, height: ringSize - 6, borderRadius: (ringSize - 6) / 2 }]}>
        <View style={[styles.innerWell, { width: ringSize - 16, height: ringSize - 16, borderRadius: (ringSize - 16) / 2 }]}>
          <View
            style={[
              styles.coneBody,
              {
                borderLeftWidth: coneWidth / 2,
                borderRightWidth: coneWidth / 2,
                borderBottomWidth: coneHeight,
              },
            ]}
          />
          <View style={styles.coneStripe} />
          <View style={styles.coneBase} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerShell: {
    backgroundColor: neo3d.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metallicRing: {
    borderWidth: 3,
    borderColor: neo3d.marineBlue,
    backgroundColor: '#E8F4FA',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopColor: neo3d.marineBlueLight,
    borderBottomColor: neo3d.marineBlueDark,
    borderLeftColor: neo3d.marineBlue,
    borderRightColor: neo3d.marineBlueDark,
  },
  innerWell: {
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
    overflow: 'hidden',
  },
  coneBody: {
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: neo3d.accentOrange,
    marginBottom: -2,
  },
  coneStripe: {
    position: 'absolute',
    top: '38%',
    width: 14,
    height: 4,
    borderRadius: 2,
    backgroundColor: neo3d.white,
    opacity: 0.85,
  },
  coneBase: {
    width: 22,
    height: 5,
    borderRadius: 3,
    backgroundColor: neo3d.accentOrangeDark,
    marginTop: 2,
  },
});
