import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import Head from 'expo-router/head';
import { useState, type KeyboardEvent } from 'react';
import { Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { JourneyBoard } from './JourneyBoard';
import {
  demoColors,
  initialRides,
  sampleRoutes,
  type JourneyPhase,
  type SampleRide,
  type SampleRoute,
} from './demoData';
import { demoStyles as styles, demoWebStyles } from './demoStyles';

interface DemoSession {
  route: SampleRoute;
  phase: JourneyPhase;
  rides: SampleRide[];
}

const initialSession: DemoSession = { route: sampleRoutes[0], phase: 'ready', rides: initialRides };

function RouteMarker({ route }: { route: SampleRoute }) {
  return (
    <View style={[styles.lineMarker, { backgroundColor: route.marker }]}>
      <Text style={styles.lineCode}>{route.line}</Text>
    </View>
  );
}

interface RouteOptionProps {
  route: SampleRoute;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}

const directionByKey: Partial<Record<string, number>> = {
  ArrowUp: -1,
  ArrowLeft: -1,
  ArrowDown: 1,
  ArrowRight: 1,
};

function RouteOption({ route, selected, disabled, onSelect }: RouteOptionProps) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (disabled || event.metaKey || event.ctrlKey || event.altKey) return;

    if (event.key === ' ') {
      event.preventDefault();
      onSelect();
      return;
    }

    const direction = directionByKey[event.key];
    if (!direction) return;

    const options = Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="radio"]') ?? []);
    if (options.length === 0) return;

    event.preventDefault();
    const currentIndex = options.indexOf(event.currentTarget);
    const nextOption = options[(currentIndex + direction + options.length) % options.length];
    nextOption.focus();
    nextOption.click();
  }

  const tabIndex = selected && !disabled ? 0 : -1;
  const webKeyboardProps = Platform.OS === 'web' ? { onKeyDown: handleKeyDown, tabIndex } as const : {};

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      aria-checked={selected}
      {...webKeyboardProps}
      accessibilityLabel={`${route.line} ${route.mode}, ${route.from} to ${route.to}, ${route.minutes} minutes`}
      disabled={disabled}
      onPress={onSelect}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={({ pressed }) => [
        styles.routeOption,
        selected && styles.selectedRoute,
        (hovered || pressed) && !disabled && styles.routeHover,
        disabled && !selected && styles.disabledRoute,
        focused && styles.focus,
      ]}
    >
      <RouteMarker route={route} />
      <View style={styles.routeDetail}>
        <Text style={styles.routeName}>{route.to}</Text>
        <Text style={styles.routeCaption}>{route.mode} · From {route.from}</Text>
      </View>
      <Text style={styles.routeMinutes}>{route.minutes} min</Text>
    </Pressable>
  );
}

function RideLog({ rides }: { rides: SampleRide[] }) {
  return (
    <View style={styles.log}>
      <Text accessibilityRole="header" style={styles.sectionHeading}>Ride history</Text>
      <View style={styles.logRows}>
        {rides.map(({ id, route, when }) => (
          <View key={id} style={styles.logRow}>
            <RouteMarker route={route} />
            <View style={styles.routeDetail}>
              <Text style={styles.routeName}>{route.to}</Text>
              <Text style={styles.routeCaption}>{when} · {route.minutes} min</Text>
            </View>
            <Text style={styles.earnedPoints}>+{route.minutes} pts</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function TravelDemo() {
  const [session, setSession] = useState(initialSession);
  const [actionFocused, setActionFocused] = useState(false);
  const [actionHovered, setActionHovered] = useState(false);
  const [resetFocused, setResetFocused] = useState(false);
  const { width } = useWindowDimensions();
  const wide = Platform.OS !== 'web' && width >= 820;
  const { route, phase, rides } = session;
  const riding = phase === 'riding';
  const points = rides.reduce((total, ride) => total + ride.route.minutes, 0);

  function selectRoute(nextRoute: SampleRoute) {
    setSession(current => current.phase === 'riding'
      ? current
      : { ...current, route: nextRoute, phase: 'ready' });
  }

  function startRide() {
    setSession(current => current.phase === 'riding'
      ? current
      : { ...current, phase: 'riding' });
  }

  function finishRide() {
    setSession(current => {
      if (current.phase !== 'riding') return current;

      const ride = { id: current.rides.length, route: current.route, when: 'Just now' };
      return { ...current, phase: 'arrived', rides: [ride, ...current.rides] };
    });
  }

  function resetDemo() {
    setSession(initialSession);
  }

  let rideStatus = `Earn ${route.minutes} points when you finish.`;
  if (riding) rideStatus = 'Finish the sample ride when you’re ready to arrive.';
  if (phase === 'arrived') rideStatus = `Ride complete. You earned ${route.minutes} points.`;

  return (
    <SafeAreaView style={styles.safe}>
      <Head>
        <title>TravelTime · Interactive demo</title>
        {Platform.OS === 'web' && <style>{demoWebStyles}</style>}
        <meta name="description" content="Take a sample transit ride through Vienna and see how TravelTime turns ride minutes into points." />
      </Head>
      <ScrollView style={styles.safe} contentContainerStyle={styles.scrollContent}>
        <View nativeID="travel-demo-page" style={[styles.page, wide && styles.pageWide]}>
          <View style={styles.topbar}>
            <View style={styles.wordmark}>
              <View style={styles.brandIcon} aria-hidden>
                <Ionicons name="train-outline" size={17} color={demoColors.panel} />
              </View>
              <Text style={styles.brandName}>TravelTime</Text>
            </View>
            <Link href="/" style={styles.backLink}>Back to app</Link>
          </View>

          <View nativeID="travel-demo-intro" style={[styles.intro, wide && styles.introWide]}>
            <View style={styles.introCopy}>
              <Text nativeID="travel-demo-title" accessibilityRole="header" style={[styles.title, wide && styles.titleWide]}>
                Good rides add up.
              </Text>
              <Text style={styles.introText}>
                Take a sample ride through Vienna. Every minute on transit earns one point.
              </Text>
            </View>
            <View nativeID="travel-demo-balance" style={styles.balance}>
              <Text style={styles.balanceLabel}>Demo balance</Text>
              <Text style={styles.balanceValue}>
                {points} <Text style={styles.balanceUnit}>pts</Text>
              </Text>
            </View>
          </View>

          <View nativeID="travel-demo-console" style={[styles.console, wide && styles.consoleWide]}>
            <View nativeID="travel-demo-routes" style={[styles.routeChooser, wide && styles.routeChooserWide]}>
              <Text accessibilityRole="header" style={styles.sectionHeading}>Choose a ride</Text>
              <View accessibilityRole="radiogroup" accessibilityLabel="Sample routes" style={styles.routeList}>
                {sampleRoutes.map(option => (
                  <RouteOption
                    key={option.line}
                    route={option}
                    selected={option.line === route.line}
                    disabled={riding}
                    onSelect={() => selectRoute(option)}
                  />
                ))}
              </View>
            </View>
            <View style={styles.journey}>
              <JourneyBoard route={route} phase={phase} />
              <View style={styles.journeyActions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={riding ? finishRide : startRide}
                  onFocus={() => setActionFocused(true)}
                  onBlur={() => setActionFocused(false)}
                  onHoverIn={() => setActionHovered(true)}
                  onHoverOut={() => setActionHovered(false)}
                  style={({ pressed }) => [
                    styles.primaryButton,
                    (actionHovered || pressed) && styles.primaryButtonHover,
                    actionFocused && styles.focus,
                  ]}
                >
                  <Text style={styles.primaryText}>
                    {riding ? 'Finish sample ride' : 'Start sample ride'}
                  </Text>
                  <Ionicons name={riding ? 'checkmark' : 'arrow-forward'} size={18} color={demoColors.panel} aria-hidden />
                </Pressable>
                <Text
                  accessibilityLiveRegion="polite"
                  aria-live="polite"
                  style={styles.rideStatus}
                >
                  {rideStatus}
                </Text>
              </View>
            </View>
          </View>

          <RideLog rides={rides} />
          <View style={styles.footer}>
            <Text style={styles.footerText}>Sample data only. This demo stays in your current session.</Text>
            <Pressable
              accessibilityRole="button"
              onPress={resetDemo}
              onFocus={() => setResetFocused(true)}
              onBlur={() => setResetFocused(false)}
              style={[styles.resetButton, resetFocused && styles.focus]}
            >
              <Text style={styles.resetText}>Reset demo</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
