import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import InfoTable from "../components/InfoTable";
import CaseStudyLayout from "../components/CaseStudyLayout";
import CaseSection from "../components/CaseSection";
import ImageBlock from "../components/ImageBlock";
import ImageRow from "../components/ImageRow";

// Change to your real file names in src/assets/images
import heroImage from "../assets/images/homefinder.png";
/*import sketchesImage from "../assets/images/homefinder-sketches.svg";
import flowsImage from "../assets/images/homefinder-flows.svg";
import homePage from "../assets/images/homefinder-home.svg";
import propertiesPage from "../assets/images/homefinder-properties.svg";
import propertyDetails from "../assets/images/homefinder-details.svg";
import listPropertyFlow from "../assets/images/homefinder-list-property.svg";
import myListings from "../assets/images/homefinder-my-listings.svg";
import mobileOne from "../assets/images/homefinder-mobile-1.svg";
import mobileTwo from "../assets/images/homefinder-mobile-2.svg";
import mobileThree from "../assets/images/homefinder-mobile-3.svg";*/

// Replace with your live website link
const LIVE_URL = "https://homefinder-frontend-umber.vercel.app/";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The Problem" },
  { id: "approach", label: "The Approach" },
  { id: "solution", label: "The Solution" },
  { id: "impact", label: "Impact" },
  { id: "reflection", label: "Reflection" },
];

const principles = [
  { bold: "Direct access:", rest: "renters call or WhatsApp the landlord from the listing page" },
  { bold: "Nothing to discover on arrival:", rest: " photos of every room, inside and out, with full details and amenities" },
  { bold: "Verified landlords:", rest: "every landlord is verified before they can list" },
  { bold: "A way to push back:", rest: "renters can report a fake listing or a landlord" },
  { bold: "Safety built into the visit:", rest: "share a listing with family and friends, including the owner's details, before going for an inspection" },
];

function LiveLink({ className = "" }) {
  return (
    <a
      href={LIVE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block font-rothek text-base font-medium text-[#4F46E5] underline underline-offset-4 transition hover:text-[#4338CA] ${className}`}
    >
      View the live website
    </a>
  );
}
 

function HomeFinderDetailsPage() {
  return (
    <div className="overflow-x-clip bg-white">
      <Navbar />

      {/* Header */}
      <header className="mx-auto max-w-[1440px] px-6 pt-10 md:px-24">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="font-rothek text-sm text-[#8A8A8A]"
        >
          <Link to="/works" className="hover:text-[#4F46E5]">
            Works
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#1F1D1D]">HomeFinder</span>
        </nav>

        <h1 className="mt-14 font-rothek text-[36px] font-medium leading-tight text-black md:text-[44px]">
          HomeFinder
        </h1>
        <p className="mt-3 font-rothek text-lg font-normal text-[#8A8A8A]">
          Finding a place to rent in Nigeria, without the runaround.
        </p>

        <LiveLink className="mt-8" />

        <img
          src={heroImage}
          alt="HomeFinder website on a laptop"
          className="mt-14 h-auto w-full object-cover"
        />

        <InfoTable
          className="mt-16"
          items={[
            { label: "Role", value: "Product Designer & Frontend Developer" },
            { label: "Industry", value: "PropTech / Real Estate" },
            { label: "Tools", value: "Figma, React, Vite, Tailwind CSS" },
            { label: "Year", value: "2026" },
            { label: "Client", value: "Personal project" },
          ]}
        />
      </header>

      {/* Table of contents + sections */}
      <CaseStudyLayout className="mt-10" sections={sections}>
        <CaseSection
  id="overview"
  label="/Overview"
  heading="The agent is the most expensive and most dangerous part of renting in Nigeria. HomeFinder removes them."
  text="HomeFinder is a rental platform that connects renters directly to verified landlords, with no middlemen. Renters see the whole property before they go, speak to the owner themselves and walk into inspections informed. I designed it and built it in React."
/>

        <CaseSection
          id="problem"
          label="/The Problem"
          heading="Renting in Nigeria shouldn't feel like guesswork."
          paragraphs={[
            "Agents sit between landlord and tenant and charge for access. Every inspection has a fee. If the house isn't right, which it often isn't, you pay again to see another one on another day. When you finally find a place, the agent's fee and some other fees arrive alongside the rent.",
            "The money is only half of it. Renters go to house inspections with strangers, to places they've never seen, with no way to verify the person or the property. Some get robbed. Some have lost their lives. A process people are forced to go through shouldn't carry that risk.",
          ]}
        />

        <CaseSection
          id="approach"
          label="/The Approach"
          heading="Remove the agent, then replace what he claimed to offer"
          paragraphs={[
            "Agents exist because renters can't reach landlords and can't verify what they're being shown. So taking agents out wasn't enough. The product had to replace what they claimed to offer: access, information and safety.",
          ]}
        >
          <ol className="mt-10 space-y-3 font-rothek text-base text-[#1F1D1D]">
            {principles.map((item, index) => (
              <li key={index}>
                <span className="font-medium">
                  {index + 1}. {item.bold}
                </span>{" "}
                {item.rest}
              </li>
            ))}
          </ol>

          
        </CaseSection>

    

        <CaseSection
          id="solution"
          label="/The Solution"
          heading="What it became"
          paragraphs={[
            "For renters, every listing shows the property in full: photos of every room, description, amenities and the landlord's details. They can call or message the landlord directly, share the listing with people they trust, and report anything that looks fake.",
            "For landlords, listing a property is a guided multi-step flow. From My Listings page they can view and manage everything they've posted. They canmark a property as rented, pause it or delete it, so the platform only shows what's actually available. ",
            "I built it in React with Vite and Tailwind, with a shared component library underneath, so the experience stays consistent as it grows.",
          ]}
        >
          <ImageBlock
            label="Homepage"
            src={heroImage}
            alt="HomeFinder homepage"
          />
          <ImageBlock
            label="Properties page"
            src={heroImage}
            alt="HomeFinder properties listing page with filters"
          />
          <ImageBlock
            label="Property details"
            src={heroImage}
            alt="HomeFinder property details page"
          />
          <ImageBlock
            label="List Property flow"
            src={heroImage}
            alt="HomeFinder multi-step List Property flow"
          />
          <ImageBlock
            label="My Listings"
            src={heroImage}
            alt="HomeFinder My Listings page for landlords"
          />
          <ImageRow
            label="MOBILE SCREENS"
            imageWidth={220}
            images={[
              { src: heroImage, alt: "Mobile homepage" },
              { src: heroImage, alt: "Mobile properties page" },
              { src: heroImage, alt: "Mobile property details page" },
            ]}
          />

          <LiveLink className="mt-12" />
        </CaseSection>

        <CaseSection
          id="impact"
          label="/Impact"
          heading="What I walked away with"
          paragraphs={[
            "HomeFinder is a working product, not just a set of screens. Anyone can open it, search properties and walk through the listing flow. [Add any real outcomes: tester feedback, listings added, people who tried it.]",
            "Building it myself also closed the gap between design and development. I made design decisions knowing what they cost to build, and I could fix issues directly instead of handing them off.",
          ]}
        />

        <CaseSection
          id="reflection"
          label="/Reflection"
          heading="What this project taught me"
          paragraphs={[
            "Designing and building the same product changes how you design. You stop drawing things that are expensive to build and start thinking in components, states and edge cases. The biggest lesson was that a good interface is more than its main screens. It's also loading states, empty states, errors and the small moments where a user would otherwise get lost.",
            "It also taught me to build for a market I understand. Knowing how renting actually works in Nigeria shaped every decision more than any trend did.",
          ]}
        >
          <p className="mt-12 font-lora text-base italic text-[#8A8A8A]">
            If you got this far...
          </p>
          <p className="mt-3 inline-block bg-[#F4F3FE] px-6 py-3 font-rothek text-2xl font-medium text-[#4F46E5]">
            Thank you.
          </p>
        </CaseSection>
      </CaseStudyLayout>

      <Footer buttonHref="#contact" />
    </div>
  );
}

export default HomeFinderDetailsPage;