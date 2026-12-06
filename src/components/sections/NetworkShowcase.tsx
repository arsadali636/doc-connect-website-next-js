import { DoctorCard } from '@/components/ui/DoctorCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Doctor } from '@/types';

// Sample UI data — clearly identified as preview content
const sampleDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Priya Sharma',
    specialty: 'Cardiologist',
    hospital: 'Apollo Hospitals, Mumbai',
    isVerified: true,
    connectionCount: 842,
  },
  {
    id: '2',
    name: 'Dr. Rahul Mehta',
    specialty: 'Neurologist',
    hospital: 'Max Healthcare, Delhi',
    isVerified: true,
    connectionCount: 1247,
  },
  {
    id: '3',
    name: 'Dr. Ananya Singh',
    specialty: 'Oncologist',
    hospital: 'Fortis Hospital, Bangalore',
    isVerified: false,
    connectionCount: 523,
  },
  {
    id: '4',
    name: 'Dr. Vikram Patel',
    specialty: 'Orthopaedic Surgeon',
    hospital: 'Medanta Medicity',
    isVerified: true,
    connectionCount: 2103,
  },
  {
    id: '5',
    name: 'Dr. Kavita Reddy',
    specialty: 'Paediatrician',
    hospital: 'Rainbow Children\'s Hospital',
    isVerified: true,
    connectionCount: 677,
  },
  {
    id: '6',
    name: 'Dr. Suresh Nair',
    specialty: 'Gastroenterologist',
    hospital: 'KIMS Hospital, Kerala',
    isVerified: false,
    connectionCount: 441,
  },
];

export function NetworkShowcase() {
  return (
    <section className="section-padding bg-white" id="network">
      <div className="container-site">
        <SectionHeader
          badge="Professional Network"
          title="Connect with Top Healthcare Professionals"
          highlight="Top Healthcare Professionals"
          description="DocConnect Pro brings together doctors, specialists, and healthcare professionals from across the country. Expand your professional network today."
        />

        {/* Preview notice */}
        <div className="mt-8 mb-6 flex items-center justify-center gap-2 bg-[#E8F0FF] rounded-xl px-4 py-3 max-w-xl mx-auto">
          <span className="text-xs text-[#0066FF] font-medium text-center">
            👩‍⚕️ These are sample profiles for design preview. Join to discover real healthcare professionals.
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {sampleDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
