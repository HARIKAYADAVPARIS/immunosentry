import React from 'react';
import { Link } from 'react-router-dom';

export function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border-t border-amber-100 py-3 px-4 text-center relative z-[60]">
      <p className="text-[10px] sm:text-xs font-medium text-amber-800 leading-tight">
        ⚠️ Research Use Only (RUO) — Predictions are based on retrospective cohort analysis and published clinical evidence. Not CE-marked or FDA-cleared. Not for direct clinical decision making.{' '}
        <Link to="/legal#regulatory-status" className="underline font-bold hover:text-amber-950 ml-1">
          Regulatory &amp; RUO Disclosure
        </Link>
      </p>
    </div>
  );
}
