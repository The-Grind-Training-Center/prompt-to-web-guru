import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Import flyer images
import baseballCampFlyer from "@/assets/flyers/baseball-camp.png";
import highSchoolWorkoutFlyer from "@/assets/flyers/high-school-workout.png";
import bigLeaguerFlyer from "@/assets/flyers/big-leaguer.png";
import littleBigLeaguerFlyer from "@/assets/flyers/little-big-leaguer.png";
import jvBackstopFlyer from "@/assets/flyers/jv-backstop.png";
import varsityBackstopFlyer from "@/assets/flyers/varsity-backstop.png";
import winterWorkoutFlyer from "@/assets/flyers/winter-workout-program-2026.png.asset.json";
import speedSchoolFlyer from "@/assets/flyers/speed-school-2026.png.asset.json";
import firstStepFlyer from "@/assets/flyers/win-the-first-step-clinic-2026.png.asset.json";
import winterSkillsFestFlyer from "@/assets/flyers/winter-skills-fest-2026.png.asset.json";



const SCHEDULE_URL = "https://thegrindtrainingcenter.myesoftplanner.com/auth/login";

// Current programs, with the seasonal workout first.
const campFlyers = [
  {
    title: "Win the First Step Speed & Infield Clinic",
    image: firstStepFlyer.url,
    registrationUrl: ""
  },
  {
    title: "Winter Skills Fest",
    image: winterSkillsFestFlyer.url,
    registrationUrl: SCHEDULE_URL
  },
  {
    title: "Speed School",
    image: speedSchoolFlyer.url,
    registrationUrl: ""
  },
  {
    title: "Winter Workout Program",
    image: new URL(winterWorkoutFlyer.url, "https://thegrindtrainingcenter.com").href,
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=9bff7969-9dde-4480-ba82-84d5bde7ab3a"
  },
  {
    title: "High School Workout Program",
    image: highSchoolWorkoutFlyer,
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=530076ba-6f86-4e6a-b43f-05764bdefce8"
  },
  {
    title: "Little Big Leaguer Program",
    image: littleBigLeaguerFlyer,
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=3384c398-1655-4408-b76e-a66cd2a230ab"
  },
  {
    title: "Big Leaguer Program",
    image: bigLeaguerFlyer,
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=1735f47d-4c9d-41af-93a1-dd1f23d63a0c"
  },
  {
    title: "The Backstop JV Catching Academy",
    image: jvBackstopFlyer,
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=79a9e208-b572-4da9-93bb-2b4cadf25274"
  },
  {
    title: "The Backstop Varsity Catching Academy",
    image: varsityBackstopFlyer,
    registrationUrl: "https://thegrindtrainingcenter.myesoftplanner.com/api/dashboard/?membership_id=a5a596af-e575-435e-a6b1-f66c80299871"
  },
];

export default function Camps() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground section-padding">
        <div className="container-wide mx-auto">
          <span className="font-heading text-sm uppercase tracking-widest text-primary mb-2 block">Level Up Your Game</span>
          <h1 className="font-heading text-5xl sm:text-6xl uppercase mb-6">
            Camps & <span className="text-primary">Clinics</span>
          </h1>
          <p className="text-xl text-secondary-foreground/80 max-w-3xl">
            We have tons of camps and clinics happening throughout the year! Covering all softball and baseball skills, hitting, speed and agility, and hand-eye coordination. Click on any flyer below to register!
          </p>
        </div>
      </section>

      {/* Camp Flyers Grid */}
      <section className="section-padding">
        <div className="container-wide mx-auto">
          <h2 className="font-heading text-3xl uppercase mb-8 text-center">
            Current <span className="text-primary">Programs</span>
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            Click on any flyer to register for that program
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campFlyers.map((flyer, index) => (
              <a
                key={index}
                href={flyer.registrationUrl || undefined}
                target={flyer.registrationUrl ? "_blank" : undefined}
                rel={flyer.registrationUrl ? "noopener noreferrer" : undefined}
                className="group block bg-card border border-border rounded-lg overflow-hidden card-hover transition-all duration-300 hover:shadow-xl hover:border-primary/50"
              >
                  <div className={`${flyer.title === "Winter Workout Program" ? "aspect-[768/994]" : flyer.title === "Win the First Step Speed & Infield Clinic" ? "aspect-[494/640]" : flyer.title === "Winter Skills Fest" || flyer.title.includes("Backstop") || flyer.title.includes("Speed School") || flyer.title.includes("Thanksgiving") || flyer.title.includes("High School") || flyer.title.includes("Pro Defense") || flyer.title.includes("Big Leaguer") ? "aspect-[4/5]" : "aspect-square"} overflow-hidden`}>
                  <img 
                    src={flyer.image} 
                    alt={flyer.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-secondary/50">
                  <h3 className="font-heading text-sm uppercase text-center group-hover:text-primary transition-colors">
                    {flyer.title}
                  </h3>
                  {flyer.registrationUrl ? (
                    <p className={`text-xs text-center text-primary mt-1 ${flyer.title === "Winter Skills Fest" ? "" : "opacity-0 group-hover:opacity-100 transition-opacity"}`}>
                      {flyer.title === "Winter Skills Fest" ? "Schedule Online →" : "Click to Register →"}
                    </p>
                  ) : (
                    <p className="text-xs text-center text-primary mt-1">
                      Registration coming soon
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container-wide mx-auto text-center">
          <h2 className="font-heading text-4xl uppercase mb-6">
            Don't See What You <span className="text-primary">Need?</span>
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-8 text-secondary-foreground/80">
            We also offer private lessons, group training, and facility rentals. Schedule online or give us a call!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
                Schedule Online
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="tel:405-495-7800">
                Call 405-495-7800
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
