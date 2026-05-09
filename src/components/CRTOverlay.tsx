/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function CRTOverlay() {
  return (
    <>
      <div className="crt-overlay" />
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-[0.03]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,1)_0%,rgba(0,0,0,1)_100%)] mix-blend-overlay" />
      </div>
    </>
  );
}
