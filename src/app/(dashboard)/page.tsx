'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { DashboardStats, Doctor } from '@/types';
import StatsCards from '@/components/dashboard/StatsCards';
import DashboardCharts from '@/components/dashboard/DashboardCharts';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorId, setDoctorId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (doctorId) params.doctorId = doctorId;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const { data } = await api.get('/dashboard/stats', { params });
      setStats(data.data);
    } catch (error) {
      console.error('Failed to load dashboard stats', error);
    } finally {
      setLoading(false);
    }
  }, [doctorId, startDate, endDate]);

  useEffect(() => {
    api.get('/doctors?limit=100').then((res) => setDoctors(res.data.data));
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics Overview</h1>
          <p className="text-sm text-slate-500">
            Track doctor workload, patient visits, and medical conditions
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="">All Doctors</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          />

          {(doctorId || startDate || endDate) && (
            <button
              onClick={() => {
                setDoctorId('');
                setStartDate('');
                setEndDate('');
              }}
              className="px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-lg font-medium"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {loading || !stats ? (
        <div className="h-64 flex items-center justify-center text-slate-500">
          Loading dashboard metrics...
        </div>
      ) : (
        <>
          <StatsCards summary={stats.summary} />
          <DashboardCharts data={stats} />
        </>
      )}
    </div>
  );
}