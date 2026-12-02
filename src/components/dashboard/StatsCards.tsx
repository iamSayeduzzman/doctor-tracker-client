import { Stethoscope, Users, TrendingUp } from 'lucide-react';

interface StatsCardsProps {
  summary: {
    totalDoctors: number;
    totalPatients: number;
    avgPatientsPerDoctor: number;
  };
}

export default function StatsCards({ summary }: StatsCardsProps) {
  const cards = [
    {
      title: 'Total Doctors',
      value: summary.totalDoctors,
      icon: Stethoscope,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Total Patients',
      value: summary.totalPatients,
      icon: Users,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Avg Patients / Doctor',
      value: summary.avgPatientsPerDoctor,
      icon: TrendingUp,
      color: 'bg-violet-50 text-violet-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{card.title}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">
                {card.value}
              </h3>
            </div>
            <div className={`p-3.5 rounded-xl ${card.color}`}>
              <Icon className="w-6 h-6" />
            </div>
          </div>
        );
      })}
    </div>
  );
}