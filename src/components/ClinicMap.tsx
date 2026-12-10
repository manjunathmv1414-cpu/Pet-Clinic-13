import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC_INFO.fullAddress
)}`;

function HospitalMarker() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={CLINIC_INFO.name}
      >
        <Pin background="#123F46" borderColor="#E58D76" glyphColor="#F8F7F1" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#252D2E]">
            <p className="font-semibold text-sm text-[#123F46]">{CLINIC_INFO.name}</p>
            <p className="text-xs text-[#252D2E]/80 mt-1">{CLINIC_INFO.addressLine1}</p>
            <p className="text-xs text-[#252D2E]/80">{CLINIC_INFO.addressLine2}</p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-semibold text-[#123F46] underline"
            >
              Open in Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ClinicMap({ heightClass = 'h-[420px] lg:h-[480px]' }: { heightClass?: string }) {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-3xl overflow-hidden bg-[#E2EFEC] border border-[#123F46]/15 flex flex-col justify-between p-8`}
      >
        <svg
          viewBox="0 0 600 420"
          fill="none"
          className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
          aria-hidden="true"
        >
          <path d="M0 110H600M0 240H600M0 340H600" stroke="#123F46" strokeOpacity="0.14" strokeWidth="1.5" />
          <path d="M140 0V420M310 0V420M470 0V420" stroke="#123F46" strokeOpacity="0.14" strokeWidth="1.5" />
          <path
            d="M40 380C150 280 260 220 390 190C480 170 545 110 590 40"
            stroke="#123F46"
            strokeOpacity="0.24"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="310" cy="210" r="68" fill="#B9CEB9" fillOpacity="0.35" />
          <circle cx="310" cy="210" r="34" fill="#E58D76" fillOpacity="0.35" />
          <circle cx="310" cy="210" r="10" fill="#123F46" />
        </svg>

        <div className="relative z-10 inline-flex items-center gap-2 self-start bg-[#F8F7F1] px-4 py-2 rounded-xl border border-[#123F46]/15 text-xs font-medium text-[#123F46]">
          <MapPin className="w-4 h-4 text-[#E58D76]" />
          <span>Meridian District Medical Campus · Portland, OR</span>
        </div>

        <div className="relative z-10 bg-[#F8F7F1] p-6 rounded-2xl border border-[#123F46]/15 max-w-md space-y-3">
          <p className="font-display text-xl text-[#123F46]">{CLINIC_INFO.name}</p>
          <p className="text-sm text-[#252D2E]/80">
            {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
          </p>
          <p className="text-xs text-[#252D2E]/70">
            Dedicated ground-level patient drop-off bay and complimentary 90-minute courtyard parking.
          </p>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#123F46] text-[#F8F7F1] text-xs font-semibold hover:bg-[#0C2B30] transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-[#E58D76]" />
            <span>Get Directions in Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${heightClass} rounded-3xl overflow-hidden border border-[#123F46]/15`}>
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} libraries={['marker']} language="en" region="US">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={CLINIC_INFO.coordinates}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <HospitalMarker />
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
