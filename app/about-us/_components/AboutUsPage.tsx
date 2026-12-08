import AboutHero from "./AboutHero";
import AboutValues from "./AboutValues";
import AboutTeam from "./AboutTeam";
import AboutServices from "./AboutServices";
import AboutPolicies from "./AboutPolicies";

export default function AboutUsPage() {
  return (
    <main className="font-poppins text-[13px] text-[#636363]">
      <AboutHero />
      <AboutValues />
      <AboutTeam />
      <AboutServices />
      {/* <AboutPolicies /> */}
    </main>
  );
}
