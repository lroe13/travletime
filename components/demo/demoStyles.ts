import { Platform, StyleSheet } from 'react-native';

import { demoColors as colors } from './demoData';

export const demoStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scrollContent: { flexGrow: 1 },
  page: { width: '100%', maxWidth: 1180, alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 20 },
  pageWide: { paddingHorizontal: 52, paddingBottom: 28 },
  topbar: {
    minHeight: 71,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  wordmark: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: { fontSize: 19, fontWeight: '700', letterSpacing: -0.5, color: colors.ink },
  backLink: { color: colors.ink, fontSize: 14, fontWeight: '600', paddingVertical: 12, textDecorationLine: 'underline' },
  intro: { marginTop: 24, marginBottom: 22, gap: 20 },
  introWide: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 40, marginBottom: 26 },
  introCopy: { flexShrink: 1 },
  title: {
    fontFamily: Platform.select({ ios: 'Georgia', web: 'Georgia, serif', default: 'serif' }),
    fontSize: 43,
    fontWeight: '400',
    lineHeight: 48,
    letterSpacing: -1.7,
    color: colors.ink,
  },
  titleWide: { fontSize: 74, lineHeight: 79, letterSpacing: -2.7 },
  introText: { fontSize: 16, lineHeight: 24, color: colors.muted, maxWidth: 430, marginTop: 8 },
  balance: {
    minWidth: 152,
    gap: 2,
    alignSelf: 'flex-start',
    backgroundColor: colors.mint,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  balanceLabel: { color: colors.muted, fontSize: 13, lineHeight: 19, fontWeight: '600' },
  balanceValue: { color: colors.ink, fontSize: 33, lineHeight: 38, fontWeight: '700', fontVariant: ['tabular-nums'] },
  balanceUnit: { fontSize: 16, lineHeight: 22, fontWeight: '600' },
  console: { borderWidth: 1, borderColor: colors.border, borderRadius: 15, overflow: 'hidden', backgroundColor: colors.panel },
  consoleWide: { flexDirection: 'row' },
  routeChooser: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 21 },
  routeChooserWide: { width: '39%', maxWidth: 392, paddingHorizontal: 22, paddingTop: 24 },
  sectionHeading: { color: colors.ink, fontSize: 23, lineHeight: 30, fontWeight: '700', letterSpacing: -0.48 },
  routeList: { gap: 7, marginTop: 13 },
  routeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 66,
    paddingVertical: 10,
    paddingHorizontal: 9,
    gap: 9,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 9,
  },
  selectedRoute: { borderColor: '#9AAE95', backgroundColor: '#EBF1E6' },
  routeHover: { backgroundColor: '#E4EDE0' },
  disabledRoute: { opacity: 0.64 },
  routeDetail: { flex: 1, minWidth: 0, gap: 3 },
  routeName: { color: colors.ink, fontSize: 15, fontWeight: '700', lineHeight: 19 },
  routeCaption: { color: colors.muted, fontSize: 13, lineHeight: 17 },
  routeMinutes: { color: colors.muted, fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  lineMarker: { width: 35, minHeight: 33, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  lineCode: { color: colors.ink, fontSize: 13, fontWeight: '800', fontVariant: ['tabular-nums'] },
  journey: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  journeyActions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12, paddingVertical: 13, paddingHorizontal: 15 },
  primaryButton: {
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.rust,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  primaryButtonHover: { backgroundColor: colors.rustHover },
  primaryText: { color: colors.panel, fontSize: 14, lineHeight: 19, fontWeight: '700' },
  rideStatus: { flexShrink: 1, color: colors.muted, fontSize: 13, lineHeight: 19 },
  focus: { outlineColor: colors.ink, outlineWidth: 2, outlineStyle: 'solid', outlineOffset: 2 },
  log: { marginTop: 24, gap: 9 },
  logRows: { borderTopColor: colors.border, borderTopWidth: 1 },
  logRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 9, borderBottomColor: colors.border, borderBottomWidth: 1 },
  earnedPoints: { fontWeight: '700', color: colors.ink, fontVariant: ['tabular-nums'], fontSize: 15 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 6 },
  footerText: { color: colors.muted, fontSize: 13, lineHeight: 18, flexShrink: 1 },
  resetButton: { borderRadius: 5, paddingVertical: 12, paddingHorizontal: 4 },
  resetText: { textDecorationLine: 'underline', fontWeight: '600', color: colors.ink, fontSize: 13 },
});

// The static export has no viewport. Media queries keep its initial layout responsive.
export const demoWebStyles = `
  #travel-demo-page ::selection {
    color: ${colors.ink};
    background: ${colors.lightGreen};
  }
  #travel-demo-page a:focus-visible {
    outline: 2px solid ${colors.ink};
    outline-offset: 3px;
  }
  @media (max-width: 819px) {
    #travel-demo-balance {
      min-width: 0;
      flex-direction: row;
      align-items: center;
      gap: 10px;
      padding-block: 5px;
      padding-inline: 12px;
    }
    #travel-demo-routes {
      padding-top: 16px;
      padding-bottom: 14px;
    }
    #travel-demo-routes [role="radio"] {
      min-height: 55px;
      padding-block: 6px;
    }
    #travel-demo-board {
      min-height: 230px;
    }
    #travel-demo-diagram {
      top: -7px;
    }
  }
  @media (min-width: 820px) {
    #travel-demo-page {
      padding-inline: 52px;
      padding-bottom: 28px;
    }
    #travel-demo-intro {
      flex-direction: row;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: 40px;
      margin-bottom: 26px;
    }
    #travel-demo-title {
      font-size: 74px;
      line-height: 79px;
      letter-spacing: -2.7px;
    }
    #travel-demo-console {
      flex-direction: row;
    }
    #travel-demo-routes {
      width: 39%;
      max-width: 392px;
      padding-inline: 22px;
      padding-top: 24px;
    }
  }
`;
