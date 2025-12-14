'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { ArrowRight, Calendar, CheckCircle, CalendarX, Palette, CreditCard, Users, TrendingUp, Repeat, School, CalendarClock, History } from 'lucide-react';
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet } from '@/components/ui/field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';


export default function PlannerPage() {
  const [registrationFixed, setRegistrationFixed] = useState(false);
  const [eventDateFixed, setEventDateFixed] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between whitespace-nowrap border-b border-border px-6 lg:px-10 py-3 bg-card sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ticket-icon lucide-ticket"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>
          <span className="font-bold text-lg tracking-tight text-slate-800">Event Guide</span>
        </div>
        <Button variant="outline" size="sm">Help Center</Button>
      </header>

      <main className="flex-1 flex justify-center py-6 px-4 md:px-8 lg:px-40">
        <div className="flex flex-col max-w-[1024px] w-full gap-8">
          {/* Progress & Hero */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex gap-6 justify-between items-center">
                <p className="text-muted-foreground text-sm font-medium leading-normal uppercase tracking-wider">Step 1 of 3</p>
              </div>
              <div className="rounded-full bg-secondary h-1.5 overflow-hidden">
                <div className="h-full rounded-full bg-primary w-1/3 transition-all duration-500 ease-out"></div>
              </div>
              <p className="text-muted-foreground text-xs font-medium leading-normal">Event Setup</p>
            </div>
            <div className="flex flex-col gap-2 pt-4">
              <h1 className="text-foreground text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Let's structure your event</h1>
              <p className="text-muted-foreground text-base font-normal leading-normal max-w-2xl">Tell us about your upcoming event to get a tailored execution plan and checklist.</p>
            </div>
          </div>
          
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="event-name">Event Name</FieldLabel>
                <Input id="event-name" placeholder="e.g. Tech Conference 2024" type="text" />
              </Field>

              <Field>
                <FieldLabel htmlFor="crowd-size">Estimated crowd</FieldLabel>
                <Select>
                  <SelectTrigger id="crowd-size">
                    <SelectValue placeholder="Select crowd size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<100">less than 100</SelectItem>
                    <SelectItem value="100-200">upto 200</SelectItem>
                    <SelectItem value="200-500">upto 500</SelectItem>
                    <SelectItem value="500-1000">upto 1000</SelectItem>
                    <SelectItem value="1000+">1000+</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <FieldSet>
                <Field orientation="horizontal" className="items-center">
                  <FieldLabel>Registration Dates Fixed?</FieldLabel>
                  <Switch checked={registrationFixed} onCheckedChange={setRegistrationFixed} />
                </Field>
                {registrationFixed && (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel htmlFor="registration-opens">Registration Opens</FieldLabel>
                      <Input id="registration-opens" type="date" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="registration-closes">Registration Closes</FieldLabel>
                      <Input id="registration-closes" type="date" />
                    </Field>
                  </div>
                )}
              </FieldSet>

              <FieldSet>
                <Field orientation="horizontal" className="items-center">
                  <FieldLabel>Event Date fixed?</FieldLabel>
                  <Switch checked={eventDateFixed} onCheckedChange={setEventDateFixed} />
                </Field>

                {eventDateFixed && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <Field>
                      <FieldLabel htmlFor="event-start">Event Start</FieldLabel>
                      <Input id="event-start" type="datetime-local"/>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="event-end">Event End</FieldLabel>
                      <Input id="event-end" type="datetime-local"/>
                    </Field>
                  </div>
                )}
              </FieldSet>

              <div className="sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8 mt-4 flex justify-end">
                <Button size="lg" className="w-full md:w-auto min-w-[300px] h-14 rounded-xl shadow-lg shadow-green-900/20 transform hover:-translate-y-1">
                  <span className="mr-2">Navigate to next step</span>
                  <ArrowRight />
                </Button>
              </div>
            </FieldGroup>
          </form>
        </div>
      </main>
    </>
  );
}
