import { Separator } from "@/components/ui/separator";
import { SidebarNav } from "@/components/sidebar-nav";
import { ProfileForm } from "./ProfileForm";

const sidebarNavItems = [
  {
    title: "Personal Information",
    href: "#personalInformation",
  },
  {
    title: "Professional Summary",
    href: "#prefessionalSummary",
  },
  {
    title: "Skills",
    href: "#skills",
  },
  {
    title: "Professional Experience",
    href: "#professionalExperience",
  },
  {
    title: "Education",
    href: "#education",
  },
  {
    title: "Certifications and Awards",
    href: "#certifactionsAndAwards",
  },
  {
    title: "Languages",
    href: "#languages",
  },
  {
    title: "Volunteer Work",
    href: "#volunteerWork",
  },
    {
    title: "Publications/Speaking Engagements",
    href: "#publicationsSpeakingEngagements",
  },
  {
    title: "References",
    href: "#references",
  },
];

interface CVFormProps {}

export function CVForm(props: CVFormProps) {
  return (
    <>
      <div className="md:hidden"></div>
      <div className="hidden space-y-6 p-10 pb-16 md:block">
        <div className="space-y-0.5">
          <h2 className="text-2xl font-bold tracking-tight">My CV</h2>
          <p className="text-muted-foreground">
            Enter your details to complete your CV.
          </p>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
          <aside className="-mx-4 lg:w-1/5">
            <SidebarNav items={sidebarNavItems} />
          </aside>
          <div className="flex-1 lg:max-w-2xl">
            <ProfileForm />
          </div>
        </div>
      </div>
    </>
  );
}
