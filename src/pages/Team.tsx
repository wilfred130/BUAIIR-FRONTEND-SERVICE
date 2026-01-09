import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import CenteredPageHero from "@/components/Refactored/centeredPageHero";
import TeamCard from "@/components/Refactored/teamCard";
import AdvisorsCard from "@/components/Refactored/advisorsCard";
import JoinTeamAction from "@/components/Refactored/JoinTeamAction";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/config/env";

const Team = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [advisors, setAdvisors] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [teamResponse, advisorResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/team`),
          fetch(`${API_BASE_URL}/advisors`),
        ]);
        const [teamData, advisorData] = await Promise.all([
          teamResponse.json(),
          advisorResponse.json(),
        ]);

        setTeamMembers(teamData);
        setAdvisors(advisorData);
      } catch (err) {
        return { error: `Error occured when fetching data` };
      }
    };

    fetchAll();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 mt-16">
        {/* Hero Section */}
        <CenteredPageHero
          badge="Our Team"
          title="Meet the minds behind our research"
          description="Our diverse team of researchers, scientists, and engineers are
              pushing the boundaries of what's possible in artificial
              intelligence and machine learning."
        />

        {/* Team Grid */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Research Team
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.name}
                image={member.image}
                name={member.name}
                role={member.role}
                bio={member.bio}
                expertise={member.expertise}
                linkedin={member.linkedin}
                twitter={member.twitter}
                email={member.email}
              />
            ))}
          </div>
        </section>

        {/* Advisors Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Advisors & Collaborators
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {advisors.map((advisor) => (
              <AdvisorsCard
                key={advisor.name}
                name={advisor.name}
                affiliation={advisor.affiliation}
                role={advisor.role}
                image={advisor.image}
              />
            ))}
          </div>
        </section>

        {/* Join Team CTA */}
        <JoinTeamAction
          title="Join Our Team"
          description="We're always looking for talented researchers and engineers
                passionate about advancing the field of AI. Check out our open
                positions."
          action="View Open Positions"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Team;
