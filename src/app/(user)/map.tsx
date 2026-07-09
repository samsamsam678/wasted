import { Colors } from '@/constants/theme'
import { useEffect, useState } from 'react'
import { StyleSheet, useColorScheme, View } from 'react-native'
import WebView from 'react-native-webview'

const API_URL = process.env.EXPO_PUBLIC_API_URL
const KAKAO_KEY = process.env.EXPO_PUBLIC_KAKAO_MAP_KEY

type StorePin = { name: string; lat: number; lng: number; stock: number }

function buildHtml(stores: StorePin[]) {
    const center = stores.length > 0
        ? { lat: stores[0].lat, lng: stores[0].lng }
        : { lat: 37.5665, lng: 126.9780 }

    return `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
    <script type="text/javascript" src="https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #map { width: 100%; height: 100%; }
        .pin {
            background: #fff;
            border: 2px solid #6db33f;
            border-radius: 10px;
            padding: 5px 10px;
            font-size: 12px;
            font-weight: 700;
            color: #3c7a22;
            white-space: nowrap;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }
        .pin.soldout { border-color: #ccc; color: #aaa; }
        .pin::after {
            content: '';
            position: absolute;
            bottom: -7px;
            left: 50%;
            transform: translateX(-50%);
            border: 6px solid transparent;
            border-top-color: #6db33f;
        }
        .pin.soldout::after { border-top-color: #ccc; }
    </style>
</head>
<body>
    <div id="map"></div>
    <script>
        var map = new kakao.maps.Map(document.getElementById('map'), {
            center: new kakao.maps.LatLng(${center.lat}, ${center.lng}),
            level: 5
        });

        var stores = ${JSON.stringify(stores)};

        stores.forEach(function(s) {
            var cls = 'pin' + (s.stock > 0 ? '' : ' soldout');
            var overlay = new kakao.maps.CustomOverlay({
                position: new kakao.maps.LatLng(s.lat, s.lng),
                content: '<div class="' + cls + '">' + s.name + '</div>',
                yAnchor: 1.4
            });
            overlay.setMap(map);
        });
    </script>
</body>
</html>`
}

export default function MapScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const [html, setHtml] = useState('')

    useEffect(() => {
        fetch(`${API_URL}/stores`)
            .then((r) => r.json())
            .then((data: any[]) => {
                const stores = data
                    .filter((s) => s.lat && s.lng && !s.isClosed)
                    .map((s) => ({
                        name: s.name,
                        lat: s.lat,
                        lng: s.lng,
                        stock: (s.products ?? []).reduce((sum: number, p: any) => sum + p.stock, 0),
                    }))
                setHtml(buildHtml(stores))
            })
            .catch(() => setHtml(buildHtml([])))
    }, [])

    if (!html) return <View style={[styles.container, { backgroundColor: C.bg }]} />

    return (
        <View style={[styles.container, { backgroundColor: C.bg }]}>
            <WebView
                source={{ html, baseUrl: 'https://map.kakao.com' }}
                style={styles.map}
                javaScriptEnabled
                domStorageEnabled
                mixedContentMode="always"
                originWhitelist={['*']}
                allowUniversalAccessFromFileURLs
                onError={(e) => console.log('WebView 에러:', e.nativeEvent)}
                onMessage={(e) => console.log('WebView 메시지:', e.nativeEvent.data)}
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
