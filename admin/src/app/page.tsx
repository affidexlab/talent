'use client';

import React, { useMemo, useState } from 'react';
import { INITIAL_TALENTS, AdminTalent } from '@/lib/talentData';

export default function AdminConsolePage() {
  const [tab, setTab] = useState<'overview' | 'queue' | 'shortlist'>('overview');
  const [talents, setTalents] = useState<AdminTalent[]>(INITIAL_TALENTS);
  const [trackFilter, setTrackFilter] = useState<'All' | 'Tech & Engineering' | 'Non-Tech & Ops'>('All');
  const [search, setSearch] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<AdminTalent | null>(null);
  const [shortlistIds, setShortlistIds] = useState<string[]>(['t-1', 't-4']);
  const [clientName, setClientName] = useState('LATO (London, UK)');
  const [roleBrief, setRoleBrief] = useState('Senior Python / AI & Cloud Engineer');
  const [dispatchedMsg, setDispatchedMsg] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return talents.filter((t) => {
      if (trackFilter !== 'All' && t.track !== trackFilter) return false;
      if (!q) return true;
      return (
        t.fullName.toLowerCase().includes(q) ||
        t.primaryRole.toLowerCase().includes(q) ||
        t.openToRoles.some((r) => r.toLowerCase().includes(q)) ||
        t.sectors.some((s) => s.toLowerCase().includes(q)) ||
        t.country.toLowerCase().includes(q)
      );
    });
  }, [talents, trackFilter, search]);

  const approveVetted = (id: string) => {
    setTalents((prev) => prev.map((t) => (t.id === id ? { ...t, vettingStatus: 'Vetted' } : t)));
    if (selectedCandidate?.id === id) {
      setSelectedCandidate((prev) => (prev ? { ...prev, vettingStatus: 'Vetted' } : null));
    }
  };

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const vettedCount = talents.filter((t) => t.vettingStatus === 'Vetted').length;
  const pendingCount = talents.filter((t) => t.vettingStatus !== 'Vetted').length;
  const shortlisted = talents.filter((t) => shortlistIds.includes(t.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="bg-navy text-white border-b border-sky-400/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/affidex-logo.jpg"
              alt="Affidex Global"
              className="w-10 h-10 rounded-xl border border-sky-400/40 object-cover"
            />
            <div>
              <div className="text-[11px] font-bold tracking-widest text-sky-300 uppercase">
                Affidex Global · affidexglobal.com
              </div>
              <h1 className="text-lg font-extrabold tracking-tight">Talent Bank Admin Console</h1>
            </div>
          </div>

          <nav className="flex items-center gap-2 bg-navyDeep p-1 rounded-xl border border-white/10">
            {[
              { id: 'overview', label: '1. Overview' },
              { id: 'queue', label: '2. Search & Vetting Queue' },
              { id: 'shortlist', label: `3. 72h Shortlist (${shortlistIds.length})` },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id as any)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  tab === item.id ? 'bg-sky-500 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {tab === 'overview' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="text-xs text-slate-500 font-semibold">Registered Talents</div>
                <div className="text-3xl font-extrabold mt-1">{talents.length}</div>
                <div className="text-xs text-emerald-600 font-bold mt-1">Nigeria &amp; Africa Bank</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="text-xs text-slate-500 font-semibold">Vetted &amp; Match-Ready</div>
                <div className="text-3xl font-extrabold mt-1 text-emerald-600">{vettedCount}</div>
                <div className="text-xs text-slate-500 mt-1">70% hands-on verified</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="text-xs text-slate-500 font-semibold">Pending Review</div>
                <div className="text-3xl font-extrabold mt-1 text-amber-500">{pendingCount}</div>
                <button
                  onClick={() => setTab('queue')}
                  className="text-xs text-sky-600 font-bold mt-1 hover:underline"
                >
                  Open Vetting Queue →
                </button>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="text-xs text-slate-500 font-semibold">Active Shortlist Picks</div>
                <div className="text-3xl font-extrabold mt-1 text-navy">{shortlistIds.length}</div>
                <button
                  onClick={() => setTab('shortlist')}
                  className="text-xs text-emerald-600 font-bold mt-1 hover:underline"
                >
                  Dispatch to Client →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h2 className="text-sm font-extrabold">Tech (42 Roles) vs Non-Tech &amp; Ops (36 Roles)</h2>
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Tech &amp; Engineering</span>
                      <span>
                        {Math.round(
                          (talents.filter((t) => t.track === 'Tech & Engineering').length / talents.length) * 100
                        )}
                        %
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 w-[40%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Non-Tech &amp; Ops (PM, Accountants, CX, Ops)</span>
                      <span>
                        {Math.round(
                          (talents.filter((t) => t.track === 'Non-Tech & Ops').length / talents.length) * 100
                        )}
                        %
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[60%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h2 className="text-sm font-extrabold">Quick Launch Actions</h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Use this Talent Bank to fulfill every 72-hour shortlist request from your UK, EU, MENA, and US startup outreach.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setTab('queue')}
                    className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold"
                  >
                    Search All Talents
                  </button>
                  <button
                    onClick={() => setTab('shortlist')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                  >
                    Build 72h Shortlist
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'queue' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, role (Accountant, Python, PMP), sector, or country..."
                className="w-full md:w-96 px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
              <div className="flex gap-1.5">
                {(['All', 'Tech & Engineering', 'Non-Tech & Ops'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setTrackFilter(f)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                      trackFilter === f
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-3 pr-3">Candidate</th>
                    <th className="py-3 pr-3">Primary Role &amp; Track</th>
                    <th className="py-3 pr-3">Sectors</th>
                    <th className="py-3 pr-3">Phone &amp; Location</th>
                    <th className="py-3 pr-3">Status</th>
                    <th className="py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-3 pr-3 font-bold">{t.fullName}</td>
                      <td className="py-3 pr-3">
                        <div className="font-semibold">{t.primaryRole}</div>
                        <div className="text-[11px] text-slate-500">{t.track}</div>
                      </td>
                      <td className="py-3 pr-3 text-slate-600">{t.sectors.join(', ')}</td>
                      <td className="py-3 pr-3">
                        <div>{t.city}, {t.country}</div>
                        <div className="font-mono text-[11px] text-slate-500">{t.phone}</div>
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            t.vettingStatus === 'Vetted'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {t.vettingStatus}
                        </span>
                      </td>
                      <td className="py-3 space-x-2">
                        <button
                          onClick={() => setSelectedCandidate(t)}
                          className="px-2.5 py-1.5 rounded-lg bg-sky-100 text-sky-700 font-bold"
                        >
                          Inspect Bio &amp; CV
                        </button>
                        <button
                          onClick={() => toggleShortlist(t.id)}
                          className={`px-2.5 py-1.5 rounded-lg font-bold ${
                            shortlistIds.includes(t.id)
                              ? 'bg-emerald-600 text-white'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {shortlistIds.includes(t.id) ? '✓ Shortlisted' : '+ Shortlist'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'shortlist' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-600">Client Company</label>
                <input
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Role Brief</label>
                <input
                  value={roleBrief}
                  onChange={(e) => setRoleBrief(e.target.value)}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {shortlisted.map((c, idx) => (
                <div key={c.id} className="p-4 rounded-2xl bg-slate-50 border border-emerald-300 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold">
                      {idx + 1}. {c.fullName}
                    </span>
                    <button
                      onClick={() => toggleShortlist(c.id)}
                      className="text-[11px] text-rose-600 font-bold"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="text-xs font-semibold text-sky-700">{c.primaryRole}</div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{c.professionalSummary}</p>
                  <div className="text-[11px] font-mono font-bold text-slate-800">
                    {c.expectedComp} + $450 Affidex EOR
                  </div>
                </div>
              ))}
            </div>

            {dispatchedMsg && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                {dispatchedMsg}
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() =>
                  setDispatchedMsg(
                    `✓ 72-Hour Shortlist for ${clientName} (${shortlisted.length} candidates) created & Match Offer notifications queued to Android app.`
                  )
                }
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold"
              >
                Send Shortlist &amp; Notify Talents 🚀
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Candidate Inspection Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-slate-950/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase text-sky-600">
                  {selectedCandidate.track}
                </span>
                <h3 className="text-lg font-extrabold">{selectedCandidate.fullName}</h3>
                <p className="text-xs text-slate-500">
                  {selectedCandidate.primaryRole} · {selectedCandidate.city}, {selectedCandidate.country} ({selectedCandidate.timezone})
                </p>
              </div>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="text-xs font-bold text-slate-500"
              >
                Close ✕
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div><strong>Email:</strong> {selectedCandidate.email}</div>
              <div><strong>Phone (WhatsApp):</strong> {selectedCandidate.phone}</div>
              <div><strong>Expected Comp:</strong> {selectedCandidate.expectedComp}</div>
              <div><strong>CV File:</strong> {selectedCandidate.cvFileName}</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-700">Professional Summary</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedCandidate.professionalSummary}
              </p>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-700">Open To Roles</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCandidate.openToRoles.map((r) => (
                  <span key={r} className="px-2 py-0.5 rounded-full bg-navy text-white text-[11px] font-semibold">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-700">Supporting Credentials</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCandidate.credentials.map((c) => (
                  <span key={c} className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                    ✓ {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              {selectedCandidate.vettingStatus !== 'Vetted' && (
                <button
                  onClick={() => approveVetted(selectedCandidate.id)}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
                >
                  Approve to Vetted Bank ✓
                </button>
              )}
              <button
                onClick={() => toggleShortlist(selectedCandidate.id)}
                className="flex-1 py-2.5 rounded-xl bg-navy text-white text-xs font-extrabold"
              >
                {shortlistIds.includes(selectedCandidate.id) ? 'Remove from Shortlist' : '+ Add to Shortlist'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
