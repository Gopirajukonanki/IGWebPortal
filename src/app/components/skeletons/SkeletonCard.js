"use client";

import React from "react";
import SkeletonBlock from "./SkeletonBlock";
import SkeletonText from "./SkeletonText";

export default function SkeletonCard({ imageHeight = 160 }) {
  return (
    <div className="fade-in" style={{ background: "#fff", borderRadius: 8, padding: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", height: "100%" }}>
      <SkeletonBlock height={imageHeight} rounded={8} />
      <div style={{ height: 12 }} />
      <SkeletonText lines={2} />
      <div style={{ height: 8 }} />
      <SkeletonBlock height={12} width="60%" />
    </div>
  );
}
