import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { subscribeToEvents, getEventsSnapshot, subscribeToMetrics, getMetricsSnapshot, subscribeToNetwork, getNetworkSnapshot, subscribeToClock, getClockSnapshot } from '@/services/liveData';

export function useLiveClock() { return useSyncExternalStore(subscribeToClock, getClockSnapshot, getClockSnapshot); }
export function useLiveMetrics() { return useSyncExternalStore(subscribeToMetrics, getMetricsSnapshot, getMetricsSnapshot); }
export function useNetworkActivity() { return useSyncExternalStore(subscribeToNetwork, getNetworkSnapshot, getNetworkSnapshot); }

export function useLiveEvents(limit = 20) {
  const events = useSyncExternalStore(subscribeToEvents, getEventsSnapshot, getEventsSnapshot);
  return useMemo(() => events.slice(0, limit), [events, limit]);
}

export function useLatestEvent() {
  const events = useSyncExternalStore(subscribeToEvents, getEventsSnapshot, getEventsSnapshot);
  return events[0] ?? null;
}

export function formatRelative(timestamp, now = new Date()) {
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diffSec < 10) return 'just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}h ago`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString();
}

export function useInterval(callback, delayMs) {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);
  useEffect(() => {
    if (delayMs === null || delayMs === undefined) return;
    const id = setInterval(() => savedCallback.current(), delayMs);
    return () => clearInterval(id);
  }, [delayMs]);
}
