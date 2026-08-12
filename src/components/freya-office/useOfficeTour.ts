"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FREYA_OFFICE_TOUR } from "@/data/freyaOfficeZones";
import { pickOfficePose } from "@/data/freyaPoses";

const ZONE_MS = 3200;
const BUBBLE_DELAY_MS = 280;

function pickMessage(messages: string[]) {
  return messages[Math.floor(Math.random() * messages.length)];
}

export function useOfficeTour() {
  const [zoneIndex, setZoneIndex] = useState(0);
  const [poseIndex, setPoseIndex] = useState(0);
  const [message, setMessage] = useState(FREYA_OFFICE_TOUR[0].messages[0]);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const lastPoseRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(false);

  const zone = FREYA_OFFICE_TOUR[zoneIndex];

  const activateZone = useCallback((index: number) => {
    const nextZone = FREYA_OFFICE_TOUR[index];
    const nextPose = pickOfficePose(lastPoseRef.current ?? undefined);
    lastPoseRef.current = nextPose;

    setZoneIndex(index);
    setPoseIndex(nextPose);
    setMessage(pickMessage(nextZone.messages));
    setBubbleVisible(false);

    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => setBubbleVisible(true), BUBBLE_DELAY_MS);
  }, []);

  const goToZone = useCallback(
    (index: number) => {
      activateZone(index);
    },
    [activateZone],
  );

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      activateZone(0);
    }
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, [activateZone]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = (zoneIndex + 1) % FREYA_OFFICE_TOUR.length;
      activateZone(next);
    }, ZONE_MS);

    return () => clearTimeout(timer);
  }, [zoneIndex, activateZone]);

  return {
    zone,
    zoneIndex,
    zoneCount: FREYA_OFFICE_TOUR.length,
    poseIndex,
    message,
    bubbleVisible,
    goToZone,
  };
}
