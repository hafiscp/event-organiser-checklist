import { Button } from '@/components/ui/button';
import { ArrowRight, Check, CheckCircle, Calendar, Group, LockOpen, Star, Ticket } from 'lucide-react';
import Link from 'next/link';

const FeaturePill = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-slate-100 shadow-sm backdrop-blur-sm">
    {icon}
    <span>{text}</span>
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
        <div className="size-8 text-foreground">
            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.8261 30.5736C16.7203 29.8826 20.2244 29.4783 24 29.4783C27.7756 29.4783 31.2797 29.8826 34.1739 30.5736C36.9144 31.2278 39.9967 32.7669 41.3563 33.8352L24.8486 7.36089C24.4571 6.73303 23.5429 6.73303 23.1514 7.36089L6.64374 33.8352C8.00331 32.7669 11.0856 31.2278 13.8261 30.5736Z" fill="currentColor"></path>
              <path clipRule="evenodd" d="M39.998 35.764C39.9944 35.7463 39.9875 35.7155 39.9748 35.6706C39.9436 35.5601 39.8949 35.4259 39.8346 35.2825C39.8168 35.2403 39.7989 35.1993 39.7813 35.1602C38.5103 34.2887 35.9788 33.0607 33.7095 32.5189C30.9875 31.8691 27.6413 31.4783 24 31.4783C20.3587 31.4783 17.0125 31.8691 14.2905 32.5189C12.0012 33.0654 9.44505 34.3104 8.18538 35.1832C8.17384 35.2075 8.16216 35.233 8.15052 35.2592C8.09919 35.3751 8.05721 35.4886 8.02977 35.589C8.00356 35.6848 8.00039 35.7333 8.00004 35.7388C8.00004 35.739 8 35.7393 8.00004 35.7388C8.00004 35.7641 8.0104 36.0767 8.68485 36.6314C9.34546 37.1746 10.4222 37.7531 11.9291 38.2772C14.9242 39.319 19.1919 40 24 40C28.8081 40 33.0758 39.319 36.0709 38.2772C37.5778 37.7531 38.6545 37.1746 39.3151 36.6314C39.9006 36.1499 39.9857 35.8511 39.998 35.764ZM4.95178 32.7688L21.4543 6.30267C22.6288 4.4191 25.3712 4.41909 26.5457 6.30267L43.0534 32.777C43.0709 32.8052 43.0878 32.8338 43.104 32.8629L41.3563 33.8352C43.104 32.8629 43.1038 32.8626 43.104 32.8629L43.1051 32.865L43.1065 32.8675L43.1101 32.8739L43.1199 32.8918C43.1276 32.906 43.1377 32.9246 43.1497 32.9473C43.1738 32.9925 43.2062 33.0545 43.244 33.1299C43.319 33.2792 43.4196 33.489 43.5217 33.7317C43.6901 34.1321 44 34.9311 44 35.7391C44 37.4427 43.003 38.7775 41.8558 39.7209C40.6947 40.6757 39.1354 41.4464 37.385 42.0552C33.8654 43.2794 29.133 44 24 44C18.867 44 14.1346 43.2794 10.615 42.0552C8.86463 41.4464 7.30529 40.6757 6.14419 39.7209C4.99695 38.7775 3.99999 37.4427 3.99999 35.7391C3.99999 34.8725 4.29264 34.0922 4.49321 33.6393C4.60375 33.3898 4.71348 33.1804 4.79687 33.0311C4.83898 32.9556 4.87547 32.8935 4.9035 32.8471C4.91754 32.8238 4.92954 32.8043 4.93916 32.7889L4.94662 32.777L4.95178 32.7688ZM35.9868 29.004L24 9.77997L12.0131 29.004C12.4661 28.8609 12.9179 28.7342 13.3617 28.6282C16.4281 27.8961 20.0901 27.4783 24 27.4783C27.9099 27.4783 31.5719 27.8961 34.6383 28.6282C35.082 28.7342 35.5339 28.8609 35.9868 29.004Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-800">MakeMyPass</span>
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
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-600">Events Organising</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Planning an event involves a thousand moving parts. We’ve organized them all into one master workflow. Ensure nothing falls through the cracks—from <span className="text-slate-900 font-medium bg-blue-50/50 px-1 rounded">Ticket Sales</span> to <span className="text-slate-900 font-medium bg-blue-50/50 px-1 rounded">Event ROI</span>.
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

          <div className="flex flex-wrap justify-center gap-y-4 gap-x-6 mt-12 text-sm text-slate-500 font-medium">
            <FeaturePill icon={<CheckCircle className="text-blue-600" />} text="Free for organizers" />
            <FeaturePill icon={<Star className="text-amber-500" />} text="Setup in 2 minutes" />
            <FeaturePill icon={<LockOpen className="text-indigo-500" />} text="No login required" />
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
