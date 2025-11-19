import React, { useState } from 'react';

const TransportationDashboard = () => {
  // Transportation icon components
  const TransportIcons = {
    bicycle: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
        <circle cx="5" cy="17" r="3"/>
        <circle cx="19" cy="17" r="3"/>
        <path d="M12 17V5l4 6h3"/>
        <path d="M5 17l7-5"/>
        <path d="M12 12l7 5"/>
      </svg>
    ),
    car: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
        <path d="M5 17h14v-5H5v5z"/>
        <path d="M6 12l1.5-4h9L18 12"/>
        <circle cx="7.5" cy="17" r="1.5"/>
        <circle cx="16.5" cy="17" r="1.5"/>
      </svg>
    ),
    train: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
        <rect x="4" y="3" width="16" height="16" rx="2"/>
        <path d="M4 11h16"/>
        <path d="M12 3v8"/>
        <circle cx="8" cy="15" r="1"/>
        <circle cx="16" cy="15" r="1"/>
        <path d="M8 19l-2 3"/>
        <path d="M16 19l2 3"/>
      </svg>
    ),
    walk: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
        <circle cx="12" cy="4" r="2"/>
        <path d="M12 6v4"/>
        <path d="M9 10l3 2 3-2"/>
        <path d="M12 12v4"/>
        <path d="M9 22l3-6 3 6"/>
      </svg>
    ),
    airplane: () => (
      