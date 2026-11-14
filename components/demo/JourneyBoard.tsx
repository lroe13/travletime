import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { demoColors, type JourneyPhase, type SampleRoute } from './demoData';

interface JourneyBoardProps {
  route: SampleRoute;
  phase: JourneyPhase;
}

const phaseLabel: Record<JourneyPhase, string> = {
  ready: 'Ready to board',
  riding: 'Ride in progress',
  arrived: 'Arrived',
};

function RouteDiagram({ route, phase }: JourneyBoardProps) {
  return (
    <View
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      pointerEvents="none"
      nativeID="travel-demo-diagram"
      style={styles.diagram}
    >
      <View style={[styles.branch, styles.branchNorth]} />
      <View style={[styles.branch, styles.branchMiddle]} />
      <View style={[styles.branch, styles.branchSouth]} />
      <View style={[styles.branch, styles.branchEast]} />
      <View style={[styles.activePath, { borderColor: route.marker }]} />
      <View style={[styles.station, styles.stationFrom, { borderColor: route.marker }]} />
      <View style={[styles.station, styles.stationVia, { borderColor: route.marker }]} />
      <View style={[styles.station, styles.stationTo, { borderColor: route.marker }]} />
      <View style={[
        styles.vehicle,
        phase === 'riding' && styles.vehicleInMotion,
        phase === 'arrived' && styles.vehicleArrived,
        { backgroundColor: route.marker },
      ]}>
        <Ionicons
          name={phase === 'arrived' ? 'checkmark' : 'train-outline'}
          size={17}
          color={demoColors.ink}
        />
      </View>
    </View>
  );
}

export function JourneyBoard({ route, phase }: JourneyBoardProps) {
  return (
    <View nativeID="travel-demo-board" style={styles.board}>
      <RouteDiagram route={route} phase={phase} />
      <View style={styles.itinerary}>
        <View style={styles.status}>
          <View style={[styles.statusDot, { backgroundColor: route.marker }]} />
          <Text style={styles.statusText} accessibilityLiveRegion="polite" aria-live="polite">
            {phaseLabel[phase]}
          </Text>
        </View>
        <View style={styles.railStops}>
          <View style={[styles.stopRail, { backgroundColor: route.marker }]} />
          <View style={styles.stop}>
            <View style={[styles.stopDot, { borderColor: route.marker }]} />
            <Text style={styles.stopLabel}>From</Text>
            <Text style={styles.stationName}>{route.from}</Text>
          </View>
          <View style={styles.stop}>
            <View style={[styles.stopDot, { borderColor: route.marker }]} />
            <Text style={styles.stopLabel}>To</Text>
            <Text style={styles.stationName}>{route.to}</Text>
          </View>
        </View>
        <Text style={styles.duration}>{route.minutes} min · {route.mode} {route.line}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: demoColors.forest,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 286,
    justifyContent: 'center',
  },
  itinerary: { gap: 17, alignItems: 'flex-start', marginVertical: 22, marginHorizontal: 26 },
  status: {
    minHeight: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { color: demoColors.lightGreen, fontSize: 13, fontWeight: '600' },
  railStops: { gap: 14, position: 'relative' },
  stopRail: { position: 'absolute', width: 2, top: 10, left: 4, bottom: 35, opacity: 0.8 },
  stop: { paddingLeft: 22, gap: 2 },
  stopDot: {
    width: 10,
    height: 10,
    position: 'absolute',
    top: 5,
    left: 0,
    borderWidth: 2,
    borderRadius: 6,
    backgroundColor: demoColors.forest,
  },
  stopLabel: { color: demoColors.lightGreen, fontSize: 13 },
  stationName: { color: demoColors.panel, fontSize: 24, fontWeight: '600', letterSpacing: -0.55 },
  duration: { color: demoColors.lightGreen, fontSize: 14, fontVariant: ['tabular-nums'] },
  diagram: {
    position: 'absolute',
    right: -28,
    width: '48%',
    minWidth: 140,
    maxWidth: 280,
    height: 260,
    top: 15,
  },
  branch: { position: 'absolute', borderColor: '#527B6C', opacity: 0.7 },
  branchNorth: { width: '92%', height: 85, left: 8, top: 20, borderTopWidth: 2, borderRightWidth: 2, borderTopRightRadius: 38 },
  branchMiddle: { width: '100%', height: 110, left: 34, top: 96, borderTopWidth: 2, borderLeftWidth: 2, borderTopLeftRadius: 48 },
  branchSouth: { width: '77%', height: 65, left: 10, top: 163, borderBottomWidth: 2, borderRightWidth: 2, borderBottomRightRadius: 32 },
  branchEast: { width: '67%', height: 142, left: 42, top: 64, borderTopWidth: 2, borderRightWidth: 2, borderTopRightRadius: 46 },
  activePath: {
    position: 'absolute',
    left: 24,
    top: 56,
    width: '100%',
    height: 150,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderBottomLeftRadius: 49,
  },
  station: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    backgroundColor: demoColors.forest,
  },
  stationFrom: { top: 51, left: 21 },
  stationVia: { top: 124, left: 21 },
  stationTo: { top: 199, left: '65%' },
  vehicle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 41,
    left: 11,
  },
  vehicleInMotion: { top: 113 },
  vehicleArrived: { top: 189, left: '65%', marginLeft: -10 },
});
