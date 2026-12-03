import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Clock, MapPin, ArrowRight } from "lucide-react";
import { format, isSameMonth, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths, parseISO, getDay } from "date-fns";
import { useState, useMemo } from "react";

const SCHEDULE_URL = "https://thegrindtrainingcenter.myesoftplanner.com/auth/login";

// Event types for recurring events
type RecurringEvent = {
  title: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  startTime: string;
  endTime: string;
  location: string;
  type: string;
  registrationUrl: string;
  startDate?: string; // YYYY-MM-DD, first date the program runs
  endDate?: string;   // YYYY-MM-DD, last date the program runs
};

// Static events for specific dates
type StaticEvent = {
  title: string;
  date: string; // YYYY-MM-DD format
  startTime: string;
  endTime: string;
  location: string;
  type: string;
  registrationUrl: string;
  image?: string;
  description?: string;
};

// Recurring weekly events from the Grind calendar
const recurringEvents: RecurringEvent[] = [
  // Tuesday - Little Big Leaguer
  {
    title: "Little Big Leaguer Program",
    dayOfWeek: 2, // Tuesday
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Youth Program",
    registrationUrl: "https://leagueapps.com/leagues/5110604"
  },
  // Thursday - Little Big Leaguer
  {
    title: "Little Big Leaguer Program",
    dayOfWeek: 4, // Thursday
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Youth Program",
    registrationUrl: "https://leagueapps.com/leagues/5110604"
  },
  // Thursday - Backstop JV Catching Academy
  {
    title: "Backstop JV Catching Academy",
    dayOfWeek: 4, // Thursday
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=79a9e208-b572-4da9-93bb-2b4cadf25274"
  },
  // Thursday - Backstop Varsity Catching Academy
  {
    title: "Backstop Varsity Catching Academy",
    dayOfWeek: 4, // Thursday
    startTime: "7:00 PM",
    endTime: "8:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=a5a596af-e575-435e-a6b1-f66c80299871"
  },
  // Thursday - Next Level Softball
  {
    title: "Next Level Softball",
    dayOfWeek: 4, // Thursday
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=b6ad033d-86a8-48af-94c4-b32436885d88"
  },
  // Sunday - Win the First Step Speed & Infield Clinic
  {
    title: "Win the First Step Speed & Infield Clinic",
    dayOfWeek: 0, // Sunday
    startTime: "2:30 PM",
    endTime: "4:00 PM",
    location: "The Grind Training Center",
    type: "Clinic",
    registrationUrl: "",
    startDate: "2026-12-13",
    endDate: "2027-12-31"
  },
  // Sunday - High School Workout Program
  {
    title: "High School Workout Program",
    dayOfWeek: 0, // Sunday
    startTime: "6:00 PM",
    endTime: "7:30 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/auth/login"
  },
];

// Days the facility is closed: no recurring programs show
const CLOSED_DATES = ["2026-11-26"];

// Special events for specific dates
const staticEvents: StaticEvent[] = [
  { title: "Facility Closed", date: "2026-11-26", startTime: "All Day", endTime: "", location: "The Grind Training Center", type: "Closed", registrationUrl: "", description: "Closed for Thanksgiving" },
  { title: "Thanksgiving Deals!", date: "2026-11-25", startTime: "All Day", endTime: "", location: "The Grind Training Center", type: "Special Event", registrationUrl: "", description: "Black Friday Blitz specials" },
  { title: "Thanksgiving Deals!", date: "2026-11-27", startTime: "All Day", endTime: "", location: "The Grind Training Center", type: "Special Event", registrationUrl: "", description: "Black Friday Blitz specials" },
  {
    title: "Santa Hitting Clinic",
    date: "2025-12-22",
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Special Event",
    registrationUrl: "https://leagueapps.com/camps/4600306-santa-hitting-clinic"
  },
  {
    title: "Poker Tournament",
    date: "2026-01-10",
    startTime: "6:30 PM",
    endTime: "",
    location: "The Grind Training Center",
    type: "Special Event",
    registrationUrl: "https://thegrindtrainingcenter.leagueapps.com/events/4811606-holiday-poker-tournament-2026",
    description: "Doors open at 6:00pm. $45 per person. Prizes, food, silent auction & more!"
  },
  {
    title: "Indoor Softball Tournament (6U-8U)",
    date: "2026-01-24",
    startTime: "All Day",
    endTime: "",
    location: "The Grind Training Center",
    type: "Tournament",
    registrationUrl: "https://thegrindtrainingcenter.leagueapps.com/events/4764911-january-24-25th-6u-8u-coach-pitch-indoor-softball-tournament",
    description: "6U-8U Coach Pitch. First 6 teams to register. $85 team entry fee."
  },
  {
    title: "Indoor Softball Tournament (6U-8U)",
    date: "2026-01-25",
    startTime: "All Day",
    endTime: "",
    location: "The Grind Training Center",
    type: "Tournament",
    registrationUrl: "https://thegrindtrainingcenter.leagueapps.com/events/4764911-january-24-25th-6u-8u-coach-pitch-indoor-softball-tournament",
    description: "6U-8U Coach Pitch. First 6 teams to register. $85 team entry fee."
  },
  // March Big Leaguer Thursdays 7-8pm
  {
    title: "Big Leaguer Program",
    date: "2026-03-05",
    startTime: "7:00 PM",
    endTime: "8:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=1735f47d-4c9d-41af-93a1-dd1f23d63a0c"
  },
  {
    title: "Big Leaguer Program",
    date: "2026-03-12",
    startTime: "7:00 PM",
    endTime: "8:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=1735f47d-4c9d-41af-93a1-dd1f23d63a0c"
  },
  {
    title: "Big Leaguer Program",
    date: "2026-03-19",
    startTime: "7:00 PM",
    endTime: "8:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=1735f47d-4c9d-41af-93a1-dd1f23d63a0c"
  },
  {
    title: "Big Leaguer Program",
    date: "2026-03-26",
    startTime: "7:00 PM",
    endTime: "8:00 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=1735f47d-4c9d-41af-93a1-dd1f23d63a0c"
  },
  // Paige's Softball Pitching Camp - April 8
  {
    title: "Paige's Softball Pitching Camp",
    date: "2026-04-08",
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Clinic",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?camp_class_id=59af1d12-01aa-4945-b178-d1f5530998a7"
  },
  // Speed & Agility with Anton - April 19 only
  {
    title: "Speed & Agility with Anton",
    date: "2026-04-19",
    startTime: "4:30 PM",
    endTime: "5:30 PM",
    location: "The Grind Training Center",
    type: "Training",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?camp_class_id=e9e97022-8029-4f3e-8792-9fac51c1d64f"
  },
  // Rapsodo Pitching Camp with Edwin Seda
  {
    title: "Rapsodo Pitching Camp with Edwin Seda",
    date: "2026-04-09",
    startTime: "TBD",
    endTime: "",
    location: "The Grind Training Center",
    type: "Clinic",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?camp_class_id=175b93e5-79fd-4155-bb5c-ec01d584d8aa"
  },
  {
    title: "Rapsodo Pitching Camp with Edwin Seda",
    date: "2026-04-16",
    startTime: "TBD",
    endTime: "",
    location: "The Grind Training Center",
    type: "Clinic",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?camp_class_id=175b93e5-79fd-4155-bb5c-ec01d584d8aa"
  },
  // Thanksgiving 3-Day Camp - Nov 23 to 25
  ...["2026-11-23", "2026-11-24", "2026-11-25"].map((date): StaticEvent => ({
    title: "Thanksgiving 3-Day Camp",
    date,
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    location: "The Grind Training Center",
    type: "Camp",
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?camp_class_id=1dbed028-b7e1-4c8f-9073-ce2ce894edbc",
  })),
  // Winter Skills Fest (girls soccer camp) - Saturday, Dec 19
  { title: "Winter Skills Fest (U7-U9)", date: "2026-12-19", startTime: "10:00 AM", endTime: "12:00 PM", location: "The Grind Training Center", type: "Camp", registrationUrl: SCHEDULE_URL, description: "Girls soccer camp, ages U7 to U9" },
  { title: "Winter Skills Fest (U10-U13)", date: "2026-12-19", startTime: "2:00 PM", endTime: "4:00 PM", location: "The Grind Training Center", type: "Camp", registrationUrl: SCHEDULE_URL, description: "Girls soccer camp, ages U10 to U13" },
  // Speed School - Tuesdays and Thursdays, Nov 17 to Dec 17
  ...["2026-11-17", "2026-11-19", "2026-11-24", "2026-12-01", "2026-12-03", "2026-12-08", "2026-12-10", "2026-12-15", "2026-12-17"].flatMap((date): StaticEvent[] => [
    { title: "Junior Speed School", date, startTime: "6:00 PM", endTime: "7:00 PM", location: "The Grind Training Center", type: "Training", registrationUrl: "", description: "Registration coming soon" },
    { title: "Elite Speed School", date, startTime: "7:00 PM", endTime: "8:00 PM", location: "The Grind Training Center", type: "Training", registrationUrl: "", description: "Registration coming soon" },
  ]),
];

type CalendarEvent = {
  id: string;
  title: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  type: string;
  registrationUrl: string;
  image?: string;
  description?: string;
};

const CATEGORY_FILTERS: { label: string; types?: string[] }[] = [
  { label: "All" },
  { label: "Camps", types: ["Camp", "Clinic"] },
  { label: "Programs", types: ["Training", "Youth Program"] },
  { label: "Facility Closures", types: ["Closed"] },
];

export default function Calendar() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Generate all events for the current month
  const events = useMemo(() => {
    const allEvents: CalendarEvent[] = [];
    
    // Generate recurring events for each day in the month
    daysInMonth.forEach(day => {
      const dayOfWeek = getDay(day);
      
      if (CLOSED_DATES.includes(format(day, 'yyyy-MM-dd'))) return;
      recurringEvents
        .filter(event => event.dayOfWeek === dayOfWeek)
        .filter(event => {
          const key = format(day, 'yyyy-MM-dd');
          if (event.startDate && key < event.startDate) return false;
          if (event.endDate && key > event.endDate) return false;
          return true;
        })
        .forEach((event, index) => {
          allEvents.push({
            id: `${format(day, 'yyyy-MM-dd')}-${event.title}-${index}`,
            title: event.title,
            date: day,
            startTime: event.startTime,
            endTime: event.endTime,
            location: event.location,
            type: event.type,
            registrationUrl: event.registrationUrl,
          });
        });
    });

    // Add static events that fall within this month
    staticEvents.forEach((event, index) => {
      const eventDate = parseISO(event.date);
      if (isSameMonth(eventDate, currentMonth)) {
        allEvents.push({
          id: `static-${event.date}-${index}`,
          title: event.title,
          date: eventDate,
          startTime: event.startTime,
          endTime: event.endTime,
          location: event.location,
          type: event.type,
          registrationUrl: event.registrationUrl,
          image: event.image,
          description: event.description,
        });
      }
    });

    return allEvents.sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [currentMonth, daysInMonth]);

  const visibleEvents = events.filter(event => {
    const filter = CATEGORY_FILTERS.find(f => f.label === activeFilter);
    return !filter?.types || filter.types.includes(event.type);
  });
  const eventsThisMonth = visibleEvents;

  const getEventsForDay = (day: Date) => {
    return visibleEvents.filter(event => isSameDay(event.date, day));
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case "Training":
        return "bg-primary/20 text-primary";
      case "Youth Program":
        return "bg-green-500/20 text-green-600";
      case "Camp":
      case "Clinic":
        return "bg-blue-500/20 text-blue-600";
      case "Tournament":
        return "bg-orange-500/20 text-orange-600";
      case "Closed":
      case "Special Event":
        return "bg-purple-500/20 text-purple-600";
      default:
        return "bg-primary/20 text-primary";
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 lg:pt-14 pb-4">
        <div className="container-wide mx-auto">
          <span className="font-heading text-sm uppercase tracking-widest text-primary mb-2 block">Upcoming Events</span>
          <h1 className="font-heading text-5xl sm:text-6xl uppercase">
            Events <span className="text-primary">Calendar</span>
          </h1>
        </div>
      </section>

      {/* Legend */}
      <section className="py-4 border-b border-border">
        <div className="container-wide mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-primary/50"></span>
              Training
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-green-500/50"></span>
              Youth Program
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-blue-500/50"></span>
              Camp
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-orange-500/50"></span>
              Tournament
            </span>
            <span className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-purple-500/50"></span>
              Special Event
            </span>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <div className="container-wide mx-auto px-4 pt-8">
        <div role="group" aria-label="Filter events by category" className="flex flex-wrap justify-center gap-2">
          {CATEGORY_FILTERS.map(f => (
            <button
              key={f.label}
              type="button"
              aria-pressed={activeFilter === f.label}
              onClick={() => setActiveFilter(f.label)}
              className={`rounded-full border px-4 py-2 text-sm font-heading uppercase tracking-wide transition-colors ${activeFilter === f.label ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar View */}
      <section className="section-padding">
        <div className="container-wide mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar Grid */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                {/* Month Navigation */}
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <button 
                    onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                    className="p-2 hover:bg-muted rounded-lg transition-colors font-bold text-xl"
                  >
                    ←
                  </button>
                  <h2 className="font-heading text-2xl uppercase">
                    {format(currentMonth, 'MMMM yyyy')}
                  </h2>
                  <button 
                    onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                    className="p-2 hover:bg-muted rounded-lg transition-colors font-bold text-xl"
                  >
                    →
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 border-b border-border">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-3 text-center text-sm font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7">
                  {/* Empty cells for days before month starts */}
                  {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                    <div key={`empty-${i}`} className="p-3 min-h-[100px] bg-muted/30" />
                  ))}
                  
                  {daysInMonth.map(day => {
                    const dayEvents = getEventsForDay(day);
                    const isToday = isSameDay(day, new Date());
                    
                    return (
                      <div 
                        key={day.toISOString()} 
                        className={`p-2 min-h-[100px] border-r border-b border-border ${isToday ? 'bg-primary/10' : ''}`}
                      >
                        <span className={`text-sm font-medium ${isToday ? 'text-primary' : 'text-foreground'}`}>
                          {format(day, 'd')}
                        </span>
                        <div className="mt-1 space-y-1">
                          {dayEvents.slice(0, 3).map(event => (
                            <div 
                              key={event.id} 
                              className={`text-xs px-1 py-0.5 rounded truncate ${getEventColor(event.type)}`}
                              title={`${event.title} - ${event.startTime}`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 3 && (
                            <span className="text-xs text-muted-foreground">+{dayEvents.length - 3} more</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Upcoming Events List */}
            <div>
              <h3 className="font-heading text-xl uppercase mb-4">Events This Month</h3>
              
              {eventsThisMonth.length === 0 ? (
                <div className="bg-muted/50 rounded-lg p-6 text-center">
                  <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No events scheduled this month.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {eventsThisMonth.map(event => (
                    <a 
                      key={event.id} 
                      href={event.registrationUrl || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-card border border-border rounded-lg overflow-hidden card-hover block group cursor-pointer"
                    >
                      {event.image && (
                        <img 
                          src={event.image} 
                          alt={event.title}
                          className="w-full h-32 object-cover"
                        />
                      )}
                      <div className="p-3">
                        <div className="flex items-start gap-3">
                          <div className="bg-primary/20 rounded-lg p-2 text-center min-w-[45px]">
                            <span className="text-primary font-heading text-lg block leading-none">
                              {format(event.date, 'd')}
                            </span>
                            <span className="text-primary text-xs uppercase">
                              {format(event.date, 'MMM')}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-heading text-sm leading-tight group-hover:text-primary transition-colors">{event.title}</h4>
                            {event.description && (
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{event.description}</p>
                            )}
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                              <Clock className="h-3 w-3 flex-shrink-0" />
                              {event.startTime}{event.endTime && ` - ${event.endTime}`}
                            </p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3 flex-shrink-0" />
                              <span className="truncate">{event.location}</span>
                            </p>
                            <div className="flex items-center justify-between mt-1">
                              <span className={`inline-block text-xs px-2 py-0.5 rounded ${getEventColor(event.type)}`}>
                                {event.type}
                              </span>
                              <span className="text-xs text-primary font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                Register <ArrowRight className="h-3 w-3" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-wide mx-auto text-center">
          <h2 className="font-heading text-4xl uppercase mb-6">
            Book Your <span className="text-primary">Session</span>
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-8 text-secondary-foreground/80">
            Can't find what you're looking for? Schedule a private lesson or cage rental online.
          </p>
          <Button variant="hero" size="xl" asChild>
            <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Schedule Online
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
