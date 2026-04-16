import { useEffect, useState } from 'react';
import {
  User,
  Droplets,
  Heart,
  Thermometer,
  Calendar,
  Activity,
  AlertCircle,
} from 'lucide-react';
import { fetchUserProfile } from '../api/analysis';
import { format } from '../utils/format';
import type { UserProfile } from '../types';

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserProfile().then((p) => {
      setProfile(p);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="h-36 bg-slate-200 rounded-2xl animate-pulse" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
            <User className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{profile.name}</h2>
            <div className="flex items-center gap-3 mt-1 text-sm text-slate-300">
              <span>{profile.age} years old</span>
              <span className="text-slate-600">·</span>
              <span>{profile.gender}</span>
              <span className="text-slate-600">·</span>
              <span className="bg-white/10 px-2 py-0.5 rounded-lg font-semibold">
                Blood Type: {profile.bloodType}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-3 text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              Last checkup: {format.date(profile.lastCheckup)}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-3">Baseline Vitals</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-red-500" />
              </div>
              <span className="text-sm font-semibold text-slate-600">Heart Rate</span>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {profile.baselineHeartRate}
              <span className="text-base font-medium text-slate-400 ml-1">bpm</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">Resting baseline</p>
          </div>

          <div className="bg-white rounded-2xl border border-blue-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <Droplets className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-sm font-semibold text-slate-600">SpO2</span>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {profile.baselineSpO2}
              <span className="text-base font-medium text-slate-400 ml-1">%</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">Oxygen saturation</p>
          </div>

          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                <Thermometer className="w-4 h-4 text-amber-500" />
              </div>
              <span className="text-sm font-semibold text-slate-600">Temperature</span>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {profile.baselineTemperature}
              <span className="text-base font-medium text-slate-400 ml-1">°C</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">Body temperature</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-4 h-4 text-slate-500" />
          <h3 className="font-bold text-slate-800">Medical Conditions</h3>
        </div>
        {profile.conditions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.conditions.map((condition, i) => (
              <span
                key={i}
                className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-xl text-sm font-medium"
              >
                {condition}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-sm">No conditions recorded.</p>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-4 h-4 text-slate-500" />
          <h3 className="font-bold text-slate-800">Device Status</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Device', value: 'HealthSync Band' },
            { label: 'Firmware', value: 'v2.4.1' },
            { label: 'Battery', value: '87%' },
            { label: 'Signal', value: 'Excellent' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-400 font-medium">{label}</p>
              <p className="text-sm font-semibold text-slate-700 mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
