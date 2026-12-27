#!/bin/bash
# 音声エンジンと素材を用意する。2回目以降は数秒。リポジトリには入れない(約2GB)
set -euo pipefail
C=${STUDIO_CACHE:-$HOME/.cache/studio}; HERE=$(cd "$(dirname "$0")" && pwd); mkdir -p "$C/assets/files" "$C/pack"
if [ ! -x "$C/vv/opt/voicevox_engine/run" ]; then echo "音声エンジンを取得中(約30秒)"
 python3 "$HERE/engine/pull.py" voicevox/voicevox_engine cpu-0.25.2 "$C/vv" run; fi
if [ ! -f "$C/assets/ok" ]; then echo "素材を取得中"; cd "$C/pack"
 for p in three@0.170.0 three-globe@2.45.7 d3-celestial@0.7.35 @fontsource/shippori-mincho-b1@6.0.0 @fontsource/courier-prime@6.0.0; do (n=$(echo "$p"|tr -dc a-z0-9); mkdir -p "$n"; tar xzf "$(npm pack "$p" --silent)" -C "$n") & done; wait
 A="$C/assets"; cp three01700/package/build/three.module.min.js threeglobe2457/package/example/img/{earth-night.jpg,earth-blue-marble.jpg,night-sky.png} d3celestial0735/package/data/{stars.6.json,constellations.lines.json} "$A/"
 cp fontsourceshipporiminchob1600/package/files/*800*.woff2 fontsourcecourierprime600/package/files/*latin-[47]00-normal.woff2 "$A/files/"
 cat fontsourceshipporiminchob1600/package/800.css fontsourcecourierprime600/package/{400,700}.css > "$A/fonts.css"; touch "$A/ok"; fi
python3 -c 'import numpy,scipy' 2>/dev/null || pip install -q numpy scipy 2>/dev/null
if ! curl -sf 127.0.0.1:50021/version >/dev/null; then (cd "$C/vv/opt/voicevox_engine"; nohup ./run --host 127.0.0.1 --port 50021 >"$C/vv.log" 2>&1 &); for _ in $(seq 60); do curl -sf 127.0.0.1:50021/version >/dev/null && break; sleep 1; done; fi
curl -sf 127.0.0.1:50021/version >/dev/null && echo "準備OK" || { tail -5 "$C/vv.log"; exit 1; }
