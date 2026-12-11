#!/usr/bin/env bash
# Claude Code 클라우드 세션(claude.ai/code, 모바일 앱) 시작 시 의존성을 설치한다.
# 로컬 PC에서는 CLAUDE_CODE_REMOTE가 true가 아니므로 아무것도 하지 않는다.
set -u
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" || exit 0

if [ -d node_modules ] && [ node_modules -nt pnpm-lock.yaml ]; then
  echo "[cloud-setup] node_modules 최신 상태 — 설치 생략"
  exit 0
fi

echo "[cloud-setup] pnpm install (frozen lockfile)"
if ! pnpm install --frozen-lockfile; then
  echo "[cloud-setup] frozen 설치 실패 → 일반 설치로 재시도" >&2
  pnpm install || echo "[cloud-setup] 의존성 설치 실패 — 세션은 계속 진행" >&2
fi
exit 0
