import { useState } from 'react';
import { Link, useNavigate } from '@/components/motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Cross,
  FlaskConical,
  Headset,
  Home,
  Hospital,
  MapPin,
  Navigation,
  Pill,
  Search,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
  Zap,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { cn } from '@/components/ui';
import heroTeamImg from '@/assets/home/hero-team.jpg';

const QUICK_ACTIONS = [
  {
    id: 'book',
    to: '/doctors',
    icon: CalendarCheck,
    en: 'Book Appointment',
    ar: 'حجز موعد',
  },
  {
    id: 'nearby',
    to: '/hospitals',
    icon: MapPin,
    en: 'Find Nearby',
    ar: 'الأقرب إليك',
  },
  {
    id: 'results',
    to: '/labs',
    icon: FlaskConical,
    en: 'Get Results',
    ar: 'نتائج التحاليل',
  },
  {
    id: 'medicine',
    to: '/medicines',
    icon: Pill,
    en: 'Reserve Medicine',
    ar: 'حجز دواء',
  },
  {
    id: 'home-service',
    to: '/clinics',
    icon: Home,
    en: 'Request Home Service',
    ar: 'خدمة منزلية',
  },
];

const FILTER_OPTIONS = [
  { id: 'doctors', to: '/doctors', icon: Stethoscope, en: 'Doctors', ar: 'الأطباء' },
  { id: 'hospitals', to: '/hospitals', icon: Hospital, en: 'Hospitals', ar: 'المستشفيات' },
  { id: 'clinics', to: '/clinics', icon: Building2, en: 'Clinics', ar: 'العيادات' },
  { id: 'pharmacies', to: '/pharmacies', icon: Cross, en: 'Pharmacies', ar: 'الصيدليات' },
  { id: 'labs', to: '/labs', icon: FlaskConical, en: 'Labs', ar: 'المعامل' },
];

const BOTTOM_STATS = [
  {
    icon: Users,
    value: '1M+',
    en: 'Happy Patients',
    ar: 'مريض سعيد',
  },
  {
    icon: ShieldCheck,
    value: '100%',
    en: 'Verified Providers',
    ar: 'مقدمو خدمة موثقون',
  },
  {
    icon: Zap,
    valueEn: 'Instant',
    valueAr: 'فوري',
    en: 'Book Appointment',
    ar: 'حجز المواعيد',
  },
  {
    icon: Headset,
    value: '24/7',
    en: 'Support',
    ar: 'دعم متواصل',
  },
];

export function LandingPage() {
  const { lang, dir } = useI18n();
  const isAr = lang === 'ar';
  const nav = useNavigate();

  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('your-location');
  const [selectedFilter, setSelectedFilter] = useState('doctors');
  const [radius, setRadius] = useState('5');

  const NextArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const handleSearch = (e) => {
    e.preventDefault();
    const term = encodeURIComponent(query.trim());
    nav(term ? `/doctors?q=${term}` : '/doctors');
  };

  const handleApplyFilter = () => {
    const target = FILTER_OPTIONS.find((f) => f.id === selectedFilter)?.to ?? '/doctors';
    nav(`${target}?radius=${radius}`);
  };

  return (
    <section className="relative -mt-[72px] min-h-[calc(100vh-12px)] overflow-hidden bg-[#EAF4FF] pt-[72px]">
      {/* Hero Background Image (Medical Team + Modern Lobby) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src={heroTeamImg}
          alt=""
          className="h-full w-full object-cover object-[72%_20%] opacity-95 lg:object-[78%_15%]"
        />
        {/* Soft glassmorphic gradient overlay so left text is crisp and right team shines */}
        <div
          className={cn(
            'absolute inset-0',
            dir === 'rtl'
              ? 'bg-gradient-to-l from-[#F2F8FF]/95 via-[#EAF4FF]/85 to-[#EAF4FF]/15'
              : 'bg-gradient-to-r from-[#F2F8FF]/95 via-[#EAF4FF]/85 to-[#EAF4FF]/15',
          )}
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0284C7]/25 via-[#38BDF8]/10 to-transparent" />
      </div>

      {/* Main Hero Container */}
      <div className="container-page relative z-10 flex flex-col justify-between pb-8 pt-6 lg:min-h-[calc(100vh-72px)] lg:pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:gap-6">
          {/* Left Column: Badge, Headline, Search, Quick Actions */}
          <div className="max-w-xl">
            {/* Companion Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#0F2942] shadow-sm backdrop-blur-md">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0284C7] text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              <span>{isAr ? 'رفيقك الذكي للرعاية الصحية' : 'Your Smart Healthcare Companion'}</span>
            </div>

            {/* Headline */}
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0F2942] sm:text-5xl lg:text-[3.5rem]">
              {isAr ? (
                <>
                  اعثر على الرعاية المناسبة،{' '}
                  <span className="relative inline-block text-[#0284C7]">
                    بالقرب منك.
                    <span className="absolute -bottom-1.5 start-0 h-1.5 w-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7]/40" />
                  </span>
                </>
              ) : (
                <>
                  Find the right care,
                  <br />
                  <span className="relative inline-block text-[#0284C7]">
                    close to you.
                    <span className="absolute -bottom-1.5 start-0 h-1.5 w-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7]/40" />
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#334155] sm:text-[17px]">
              {isAr
                ? 'أطباء ومستشفيات وعيادات ومعامل وصيدليات على منصة واحدة متكاملة — مدعومة بالموقع الجغرافي، مصممة لصحتك.'
                : 'Doctors, hospitals, clinics, labs and pharmacies on one integrated platform — powered by location, built for your health.'}
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-7 flex flex-col gap-2 rounded-2xl border border-white/90 bg-white/85 p-2 shadow-[0_12px_36px_rgba(2,132,199,0.12)] backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full"
            >
              <div className="relative flex flex-1 items-center">
                <Search className="pointer-events-none absolute start-4 h-4 w-4 text-[#64748B]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isAr
                      ? 'ابحث عن طبيب، مستشفى، أو خدمة...'
                      : 'Search for a doctor, hospital, or service...'
                  }
                  className="h-11 w-full bg-transparent pe-3 ps-10 text-sm text-[#0F2942] outline-none placeholder:text-[#64748B]"
                />
              </div>

              <div className="hidden h-6 w-px bg-slate-200 sm:block" />

              <div className="relative flex items-center px-2 sm:px-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#0284C7]" />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  aria-label={isAr ? 'موقعك' : 'Your Location'}
                  className="h-10 cursor-pointer bg-transparent pe-2 ps-1.5 text-sm font-medium text-[#0F2942] outline-none"
                >
                  <option value="your-location">{isAr ? 'موقعك الحالي' : 'Your Location'}</option>
                  <option value="tanta">{isAr ? 'طنطا، الغربية' : 'Tanta, Gharbia'}</option>
                  <option value="cairo">{isAr ? 'القاهرة' : 'Cairo'}</option>
                  <option value="alex">{isAr ? 'الإسكندرية' : 'Alexandria'}</option>
                </select>
              </div>

              <button
                type="submit"
                aria-label={isAr ? 'بحث' : 'Search'}
                className="grid h-11 w-full shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#0369A1] text-white shadow-[0_6px_20px_rgba(2,132,199,0.4)] transition hover:scale-[1.03] active:scale-95 sm:w-11 sm:rounded-full"
              >
                <NextArrow className="h-5 w-5" />
              </button>
            </form>

            {/* 5 Quick Action Cards */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {QUICK_ACTIONS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/85 bg-white/75 px-2 py-3.5 text-center shadow-[0_6px_20px_rgba(15,41,66,0.06)] backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_28px_rgba(2,132,199,0.16)]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E0F2FE] text-[#0284C7] transition group-hover:bg-[#0284C7] group-hover:text-white">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight text-[#0F2942]">
                    {isAr ? item.ar : item.en}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Map Tablet + Floating Provider Cards + Filter Panel */}
          <div className="relative mt-6 flex items-center justify-center lg:mt-24">
            <div className="relative w-full max-w-[620px]">
              {/* 3D Tilted Glowing Map Tablet */}
              <div
                className="relative mx-auto h-[290px] w-full overflow-hidden rounded-[26px] border-2 border-[#7DD3FC]/80 bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#BAE6FD] shadow-[0_24px_60px_rgba(2,132,199,0.32)] sm:h-[320px]"
                style={{
                  transform: 'perspective(1100px) rotateX(18deg) rotateY(-4deg)',
                }}
              >
                {/* Stylized Map Grid & Roads */}
                <svg
                  className="absolute inset-0 h-full w-full opacity-55"
                  viewBox="0 0 600 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="600" height="320" fill="#E6F4FE" />
                  <path d="M0 90 Q180 60 320 120 T600 80" stroke="#93C5FD" strokeWidth="14" />
                  <path d="M80 0 Q140 160 110 320" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M260 0 Q300 150 280 320" stroke="#FFFFFF" strokeWidth="12" />
                  <path d="M440 0 Q410 170 470 320" stroke="#FFFFFF" strokeWidth="9" />
                  <path d="M0 210 Q240 240 600 180" stroke="#FFFFFF" strokeWidth="10" />
                  <circle cx="300" cy="160" r="68" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 6" />
                  <circle cx="300" cy="160" r="38" fill="#38BDF8" fillOpacity="0.18" />
                </svg>

                {/* Central Pulsing ECG Pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative grid h-14 w-14 place-items-center rounded-full bg-[#0284C7] text-white shadow-[0_0_28px_rgba(2,132,199,0.75)] ring-4 ring-white/80">
                    <Navigation className="h-6 w-6" />
                  </div>
                </div>

                {/* Decorative Map Pins */}
                <span className="absolute left-[18%] top-[56%] grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white shadow-md ring-2 ring-white">
                  <Cross className="h-4 w-4" />
                </span>
                <span className="absolute left-[68%] top-[28%] grid h-8 w-8 place-items-center rounded-full bg-[#0284C7] text-white shadow-md ring-2 ring-white">
                  <Stethoscope className="h-4 w-4" />
                </span>
                <span className="absolute left-[40%] top-[74%] grid h-8 w-8 place-items-center rounded-full bg-violet-600 text-white shadow-md ring-2 ring-white">
                  <FlaskConical className="h-4 w-4" />
                </span>
              </div>

              {/* Floating Card 1: Nasr Hospital */}
              <Link
                to="/hospitals"
                className="absolute -top-6 start-2 z-20 flex w-[210px] items-center gap-2.5 rounded-2xl border border-white/90 bg-white/90 p-2.5 shadow-[0_12px_30px_rgba(15,41,66,0.14)] backdrop-blur-md transition hover:-translate-y-1 sm:start-6"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky-100 text-[#0284C7]">
                  <Hospital className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#0F2942]">
                    {isAr ? 'مستشفى النصر' : 'Nasr Hospital'}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-600">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-[#0F2942]">4.8</span> (3.5k) · 1.2 km
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#0284C7]">
                    {isAr ? 'عرض التفاصيل' : 'View Details'} <NextArrow className="h-2.5 w-2.5" />
                  </span>
                </div>
              </Link>

              {/* Floating Card 2: Dr. Ahmed Hassan */}
              <Link
                to="/doctors"
                className="absolute end-2 top-2 z-20 hidden w-[215px] items-center gap-2.5 rounded-2xl border border-white/90 bg-white/90 p-2.5 shadow-[0_12px_30px_rgba(15,41,66,0.14)] backdrop-blur-md transition hover:-translate-y-1 sm:flex lg:end-20"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-100 text-[#0369A1]">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#0F2942]">
                    {isAr ? 'د. أحمد حسن' : 'Dr. Ahmed Hassan'}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">
                    {isAr ? 'استشاري قلب' : 'Cardiologist'}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-600">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-[#0F2942]">4.9</span> · 800 m
                  </p>
                </div>
              </Link>

              {/* Floating Card 3: Life Pharmacy */}
              <Link
                to="/pharmacies"
                className="absolute -bottom-3 start-8 z-20 flex w-[205px] items-center gap-2.5 rounded-2xl border border-white/90 bg-white/90 p-2.5 shadow-[0_12px_30px_rgba(15,41,66,0.14)] backdrop-blur-md transition hover:-translate-y-1 sm:start-16"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
                  <Cross className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#0F2942]">
                    {isAr ? 'صيدلية لايف' : 'Life Pharmacy'}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-600">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-[#0F2942]">4.7</span> (856) · 600 m
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                    {isAr ? 'عرض التفاصيل' : 'View Details'} <NextArrow className="h-2.5 w-2.5" />
                  </span>
                </div>
              </Link>

              {/* Floating Filter Results Panel */}
              <div className="absolute -bottom-4 end-0 z-30 hidden w-[176px] rounded-2xl border border-white/90 bg-white/85 p-3 shadow-[0_14px_34px_rgba(2,132,199,0.2)] backdrop-blur-xl md:block">
                <p className="mb-2 text-xs font-bold text-[#0F2942]">
                  {isAr ? 'تصفية النتائج' : 'Filter Results'}
                </p>
                <div className="space-y-1">
                  {FILTER_OPTIONS.map((opt) => {
                    const active = selectedFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedFilter(opt.id)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-lg px-2 py-1 text-[11px] font-medium transition',
                          active ? 'bg-[#E0F2FE] text-[#0284C7]' : 'text-[#334155] hover:bg-slate-100/80',
                        )}
                      >
                        <span className="flex items-center gap-1.5">
                          <opt.icon className="h-3.5 w-3.5" />
                          {isAr ? opt.ar : opt.en}
                        </span>
                        {active && <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/70 pt-2 text-[11px]">
                  <span className="text-slate-500">{isAr ? 'ضمن:' : 'Within:'}</span>
                  <select
                    value={radius}
                    onChange={(e) => setRadius(e.target.value)}
                    className="bg-transparent font-semibold text-[#0F2942] outline-none"
                  >
                    <option value="2">2 km</option>
                    <option value="5">5 km</option>
                    <option value="10">10 km</option>
                    <option value="25">25 km</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleApplyFilter}
                  className="mt-2.5 w-full rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] py-1.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  {isAr ? 'تطبيق' : 'Apply'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Floating Stats Bar */}
        <div className="mx-auto mt-10 w-full max-w-4xl rounded-2xl border border-white/90 bg-white/80 px-6 py-4 shadow-[0_14px_40px_rgba(2,132,199,0.14)] backdrop-blur-xl sm:rounded-full">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-slate-200/80 rtl:sm:divide-x-reverse">
            {BOTTOM_STATS.map((stat, idx) => (
              <div key={idx} className="flex items-center justify-center gap-3 px-2">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E0F2FE] text-[#0284C7]">
                  <stat.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-base font-extrabold leading-tight text-[#0F2942]">
                    {stat.value ?? (isAr ? stat.valueAr : stat.valueEn)}
                  </p>
                  <p className="truncate text-xs font-medium text-slate-600">
                    {isAr ? stat.ar : stat.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
