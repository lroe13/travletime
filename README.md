# TravelTime

TravelTime turns public transport minutes into points. The Expo app brings ride tracking, trip history, and a points balance together in one place. The [FastAPI backend](https://github.com/lucasroeder13/backend-traveltime) matches GPS observations to transit routes and records completed rides.

![TravelTime demo showing a Vienna transit route, points balance, and recent rides](docs/traveltime-demo.png)

## Try the demo

Choose a Vienna route, start and finish a sample ride, then see the points and ride history update. The demo uses sample data and runs without an account, API, or location permission.

```sh
npm ci
npm run web
```

Open [localhost:8081/demo](http://localhost:8081/demo) or choose **Try the demo** on the welcome screen. If Expo selects another port, use the URL it prints.

## Run with the API

Start the [backend](https://github.com/lucasroeder13/backend-traveltime#run-locally), then point Expo at it:

```sh
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000 npm run web
```

For a physical device, use the computer's LAN address. Use a native development build via `npm run ios` or `npm run android` for background location. Start tracking in the app after signing in. Browser users can try the demo and use account features with the local API.

## Project layout

| Path | Responsibility |
| --- | --- |
| `app/` | Expo Router screens and navigation |
| `components/demo/` | Sample routes, ride simulation, and demo UI |
| `lib/api/` | API configuration, requests, and session storage |
| `lib/tracking/` | Native location permission and background task |

## Checks

```sh
npm run check
npm run build:web
```

The web build writes static files to `dist/`. Serve that directory with clean URL support and use `/demo` as the portfolio link.
