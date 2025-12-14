'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';

export default function PlannerPage() {
  const [registrationFixed, setRegistrationFixed] = useState(true);
  const [eventDateFixed, setEventDateFixed] = useState(true);

  return (
    <>
      <header className="w-full border-b border-solid border-border bg-[#111418]">
        <div className="px-4 md:px-10 py-3 flex items-center justify-between max-w-[1200px] mx-auto w-full">
          <div className="flex items-center gap-4 text-white">
            <div className="size-8 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">event_note</span>
            </div>
            <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">MakeMyPass Blueprint</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className='bg-[#283039] hover:bg-[#3b4754]'>Login</Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-start py-8 px-4 sm:px-6 lg:px-8 w-full">
        <div className="w-full max-w-[720px] flex flex-col gap-6">

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-end">
              <p className="text-primary text-sm font-medium uppercase tracking-wider">Step 1 of 3</p>
              <p className="text-muted-foreground text-sm font-medium">Basics</p>
            </div>
            <Progress value={33} className="h-2 rounded-full bg-[#3b4754]" />
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight">Event Blueprint Setup</h1>
            <p className="text-muted-foreground text-base md:text-lg font-normal leading-relaxed">
              Tell us a little about your event so we can build the perfect checklist for you.
            </p>
          </div>

          <div className="bg-card/50 border border-border/50 rounded-xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold uppercase tracking-wide" htmlFor="event-name">Event Name</label>
                  <Input className="h-14 placeholder:text-muted-foreground/50 px-4 text-base" id="event-name" placeholder="e.g., Global Tech Summit 2024" type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold uppercase tracking-wide" htmlFor="crowd-size">Estimated Crowd</label>
                  <div className="relative">
                    <Select>
                      <SelectTrigger className="h-14 px-4 text-base" id="crowd-size">
                        <SelectValue placeholder="Select crowd size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="<100">Less than 100</SelectItem>
                        <SelectItem value="100-200">Up to 200</SelectItem>
                        <SelectItem value="200-500">Up to 500</SelectItem>
                        <SelectItem value="1000+">1000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="h-px bg-border/50 w-full my-2"></div>

              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-base font-semibold">Registration Dates Fixed?</span>
                    <span className="text-muted-foreground text-sm">Do you know when ticket sales start?</span>
                  </div>
                  <Switch checked={registrationFixed} onCheckedChange={setRegistrationFixed} />
                </div>
                
                {registrationFixed && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium">Registration Start Date</label>
                      <Input className="h-12 text-sm" type="date" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium">Registration End Date <span className="text-muted-foreground text-xs font-normal">(Optional)</span></label>
                      <Input className="h-12 text-sm" type="date" />
                    </div>
                  </div>
                )}
              </div>

              <div className="h-px bg-border/50 w-full my-2"></div>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-base font-semibold">Event Date Fixed?</span>
                    <span className="text-muted-foreground text-sm">Have you finalized the event schedule?</span>
                  </div>
                  <Switch checked={eventDateFixed} onCheckedChange={setEventDateFixed} />
                </div>
                
                {eventDateFixed && (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium">Event Start Date & Time</label>
                      <Input className="h-12 text-sm" type="datetime-local" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium">Event End Date & Time</label>
                      <Input className="h-12 text-sm" type="datetime-local" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="pt-6">
                <Button size="lg" className="w-full h-14 text-base font-bold shadow-lg shadow-blue-900/20 active:scale-[0.98]">
                  <span>Generate Blueprint & Continue</span>
                  <span className="material-symbols-outlined text-xl">arrow_forward</span>
                </Button>
              </div>

            </form>
          </div>

          <p className="text-center text-muted-foreground text-xs pb-8">
            By continuing, you agree to MakeMyPass's <a className="underline hover:text-white transition-colors" href="#">Terms of Service</a> and <a className="underline hover:text-white transition-colors" href="#">Privacy Policy</a>.
          </p>
        </div>
      </main>
    </>
  );
}
