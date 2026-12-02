'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Building2, Phone, Mail } from 'lucide-react';
import api from '@/lib/api';
import { Doctor, Patient } from '@/types';
import PatientModal from '@/components/patients/PatientModal';

function DoctorDetailsContent() {
  const params = useParams();
  const id = params?.id as string;

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchDoctorDetails = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/doctors/${id}`);
      setDoctor(data.data.doctor);
      setPatients(data.data.patients);
    } catch (error) {
      console.error('Failed to load doctor details', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDoctorDetails();
  }, [fetchDoctorDetails]);

  const handleDeletePatient = async (patientId: string) => {
    if (!confirm('Remove this patient record?')) return;
    try {
      await api.delete(`/patients/${patientId}`);
      fetchDoctorDetails();
    } catch (error) {
      alert('Failed to delete patient');
    }
  };

  if (loading) {
    return <div className="p-8 text-slate-500">Loading doctor details...</div>;
  }

  if (!doctor) {
    return <div className="p-8 text-rose-600">Doctor not found.</div>;
  }

  return (
    <div className="space-y-6">
      <Link
        href="/doctors"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Doctors
      </Link>

      {/* Doctor Profile Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full mb-2">
            {doctor.specialization}
          </span>
          <h1 className="text-2xl font-bold text-slate-900">{doctor.name}</h1>
          <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-600">
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-slate-400" />
              {doctor.hospital}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-slate-400" />
              {doctor.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-slate-400" />
              {doctor.email}
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Patient to Doctor
        </button>
      </div>

      {/* Assigned Patients Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            Assigned Patients ({patients.length})
          </h2>
        </div>

        {patients.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm">
            No patients assigned to this doctor yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3 font-semibold">Patient Name</th>
                  <th className="px-5 py-3 font-semibold">Age / Gender</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Condition</th>
                  <th className="px-5 py-3 font-semibold">Visit Date</th>
                  <th className="px-5 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {patients.map((patient) => (
                  <tr key={patient._id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {patient.name}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {patient.age} yrs • {patient.gender}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{patient.phone}</td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        {patient.condition}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {new Date(patient.visitDate).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => handleDeletePatient(patient._id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <PatientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchDoctorDetails}
        fixedDoctorId={doctor._id}
      />
    </div>
  );
}

export default function DoctorDetailsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-500">Loading doctor details...</div>}>
      <DoctorDetailsContent />
    </Suspense>
  );
}