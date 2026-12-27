#!/bin/bash
# 完成動画を GitHub リリースに置き、投稿サービスが取りに来る公開URLを出す。release.sh <話> put|del
# 注意: put した時点で動画は誰でも見られる
set -euo pipefail
S=$(cd "$(dirname "$0")" && pwd); ep=${1:?}; R=$(git -C "$S" remote get-url origin | sed -E 's#\.git$##; s#.*[/:]([^/]+/[^/]+)$#\1#'); tag="video-$ep"; f="$S/out/$ep/$ep.mp4"
id(){ gh api "repos/$R/releases/tags/$tag" --jq .id 2>/dev/null || true; }
case ${2:?} in
 put) "$S/studio.sh" check "$ep"; i=$(id); case "$i" in ''|*[!0-9]*) i=$(gh api -X POST "repos/$R/releases" -f tag_name="$tag" -f target_commitish="$(git -C "$S" rev-parse HEAD)" -f name="$ep" -F prerelease=true --jq .id);; esac
  gh api -X POST -H 'Content-Type: video/mp4' "https://uploads.github.com/repos/$R/releases/$i/assets?name=v$(date +%s).mp4" --input "$f" --jq .browser_download_url;;
 del) i=$(id); case "$i" in ''|*[!0-9]*) echo なし;; *) gh api -X DELETE "repos/$R/releases/$i"; gh api -X DELETE "repos/$R/git/refs/tags/$tag"; echo 削除した;; esac;;
esac
