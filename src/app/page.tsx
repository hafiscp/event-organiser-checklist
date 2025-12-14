import { Button } from '@/components/ui/button';
import { ArrowRight, Check, CheckCircle, Calendar, Group, LockOpen, Star, Ticket } from 'lucide-react';
import Link from 'next/link';

const FeaturePill = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200/80">
    {icon}
    <span className="text-xs">{text}</span>
  </div>
);

const FloatingCard = ({ icon, title, subtitle, statusIcon, className }: { icon: React.ReactNode, title: string, subtitle: string, statusIcon: React.ReactNode, className: string }) => (
  <div className={`hidden lg:block absolute p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/50 ${className}`}>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <div className={`h-2.5 rounded-full mb-1.5 bg-slate-200 ${title}`}></div>
        <div className={`h-2 rounded-full bg-slate-100 ${subtitle}`}></div>
      </div>
      <div className="ml-2 pl-2 border-l border-slate-100">
        {statusIcon}
      </div>
    </div>
  </div>
);


export default function Home() {
  return (
    <div className="bg-surface text-text-main min-h-screen w-full overflow-x-hidden flex flex-col relative selection:bg-blue-100 selection:text-blue-900">
      
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-blue-50/80 via-white to-white"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-indigo-50/60 via-white to-white"></div>
        <div className="absolute top-[15%] left-[20%] w-96 h-96 bg-blue-200/20 rounded-full blur-[100px] mix-blend-multiply"></div>
        <div className="absolute bottom-[20%] right-[15%] w-[30rem] h-[30rem] bg-indigo-200/20 rounded-full blur-[100px] mix-blend-multiply"></div>
        
        <FloatingCard 
          icon={<div className="w-10 h-10 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl"><Calendar/></div>}
          title="w-24"
          subtitle="w-16"
          statusIcon={<Check className="text-green-500 text-2xl"/>}
          className="top-[25%] left-[8%] animate-float rotate-[-6deg]"
        />

        <FloatingCard 
          icon={<div className="w-10 h-10 bg-purple-50 text-purple-600 flex items-center justify-center rounded-xl"><Ticket/></div>}
          title="w-28"
          subtitle="w-12"
          statusIcon={<Check className="text-green-500 text-2xl"/>}
          className="bottom-[25%] left-[15%] animate-float-delayed rotate-[3deg]"
        />
        
        <FloatingCard 
          icon={<div className="w-10 h-10 bg-indigo-50 text-indigo-600 flex items-center justify-center rounded-xl"><Group/></div>}
          title="w-20"
          subtitle="w-14"
          statusIcon={<CheckCircle className="text-slate-300 text-2xl"/>}
          className="top-[30%] right-[10%] animate-float rotate-[6deg]"
        />
      </div>

      <header className="w-full flex justify-between items-center px-6 py-5 md:px-12 fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-white/80 to-transparent backdrop-blur-[2px]">
        <div className="flex items-center gap-3">
          <span className="font-bold text-lg tracking-tight text-slate-800">MakeMyPass Event Checklist</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 relative z-10 w-full max-w-5xl mx-auto h-full">
        <div className="flex flex-col items-center max-w-4xl gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-100 text-blue-700 text-xs font-semibold mb-2 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Organiser Checklist Tool
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] md:leading-[1.15]">
            Zero Chaos at <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-green-600">Events Organising</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Planning an event involves a thousand moving parts. Ensure nothing falls through the cracks.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
             <Button asChild size="lg" className="group relative font-semibold text-lg px-8 py-7 rounded-full transition-all duration-300 shadow-xl shadow-blue-500/20 hover:shadow-blue-600/30 hover:-translate-y-1 overflow-hidden w-full sm:w-auto">
                <Link href="/planner">
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                    Guide Me
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-y-3 gap-x-4 mt-12 text-slate-500 font-medium">
            <FeaturePill icon={<CheckCircle size={16} className="text-slate-500" />} text="Free for organizers" />
            <FeaturePill icon={<Star size={16} className="text-slate-500" />} text="Setup in 2 minutes" />
            <FeaturePill icon={<LockOpen size={16} className="text-slate-500" />} text="No login required" />
          </div>
        </div>
      </main>

       <div className="fixed bottom-6 left-6 z-50">
          <Button variant="outline" size="icon" className="bg-white hover:bg-slate-50 text-slate-600 w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-[0_4px_20px_rgb(0,0,0,0.08)] border border-slate-100 hover:scale-110">
              <span className="font-bold text-lg font-display">?</span>
          </Button>
      </div>

    </div>
  );
}
