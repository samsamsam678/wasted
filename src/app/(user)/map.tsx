import { Colors } from '@/constants/theme'
import { StyleSheet, useColorScheme, View } from 'react-native'
import WebView from 'react-native-webview'

const STORES = [
    { name: '파리지엔 베이커리', lat: 37.5172, lng: 127.0473 },
    { name: '그린 샐러드랩', lat: 37.5180, lng: 127.0480 },
    { name: '오월의 종', lat: 37.5165, lng: 127.0460 },
]

const mapHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #map { width: 100%; height: 100%; }
    </style>
</head>
<body>
    <div id="map"></div>
    <script>
        var map = L.map('map').setView([37.5172, 127.0473], 15);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        var stores = ${JSON.stringify(STORES)};

        stores.forEach(function(store) {
            L.marker([store.lat, store.lng])
                .addTo(map)
                .bindTooltip('<b>' + store.name + '</b>', {
                    permanent: true,
                    direction: 'top',
                    offset: [0, -10]
                });
        });
    </script>
</body>
</html>
`

export default function MapScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']

    return (
        <View style={[styles.container, { backgroundColor: C.bg }]}>
            <WebView
                source={{ html: mapHtml }}
                style={styles.map}
                javaScriptEnabled
                domStorageEnabled
                mixedContentMode="always"
                onError={(e) => console.log('WebView 에러:', e.nativeEvent)}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
})
