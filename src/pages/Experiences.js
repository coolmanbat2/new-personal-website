import "../css/Experiences.css";
import "../css/Main.css";

import InformationCard from "../components/InformationCard.js";
import Skill from "../components/Skill.js";
import Contact from "../components/Contact.js";
import React from "react";
import tdLogo from "../static/td-logo.png";

function Experiences() {
  function softwareEngineerSkills() {
    return (
      <>
        <Skill>Java (Spring Boot)</Skill>
        <Skill>Python</Skill>
        <Skill>Docker</Skill>
        <Skill>Linux</Skill>
        <Skill>Dynatrace</Skill>
        <Skill>Splunk</Skill>
        <Skill>Jira</Skill>
        <Skill>Confluence</Skill>
        <Skill>MySQL</Skill>
      </>
    );
  }

  return (
    <div id="experience">
      <div className="main-color header">Experience</div>
      <div className="experiences">
        <InformationCard
          title="Software Engineer - TD Bank"
          dates="January 2025 - Present"
          src={tdLogo}
          skills={softwareEngineerSkills()}
        >
          <ul className="experience-bullets">
            <li>
              Delivered production fixes for recurring defects in a
              Java/Spring Boot credit-application platform, improving workflow
              stability for internal sales teams.
            </li>
            <li>
              Used AI-assisted Confluence runbook guidance to support incident
              research, root-cause investigation, and on-call triage.
            </li>
            <li>
              Investigated production incidents across services and downstream
              dependencies for systems serving 50,000+ employees, using Splunk
              and Dynatrace to trace failures.
            </li>
            <li>
              Validated change controls, rollback plans, and operational risk
              for 10+ monthly deployments, supporting release readiness and
              audit requirements.
            </li>
            <li>
              Earned VP-level recognition for cybersecurity volunteer-program
              ideas adopted across the enterprise.
            </li>
            <li>
              Gathered and provided information for team responses to audit and
              business requests, following the requirements supplied.
            </li>
          </ul>
        </InformationCard>
        <InformationCard
          title="Personal Banking Associate - TD Bank"
          dates="January 2024 - December 2024"
          src={tdLogo}
          skills={
            <>
              <Skill>Salesforce</Skill>
              <Skill>Financial Services</Skill>
              <Skill>Client Service</Skill>
            </>
          }
        >
          <ul className="experience-bullets">
            <li>
              Applied Agile project-management methods to coordinate branch work
              and improve project-completion efficiency by 20%.
            </li>
            <li>
              Managed 200+ Salesforce leads, supporting branch sales workflows,
              organized follow-up, and ongoing client relationships.
            </li>
            <li>
              Used financial software and established operating procedures to
              process banking transactions and support compliant client service.
            </li>
          </ul>
        </InformationCard>
        <InformationCard
          title="Customer Experience Associate - TD Bank"
          dates="November 2022 - December 2023"
          src={tdLogo}
          skills={
            <>
              <Skill>Client Service</Skill>
              <Skill>Financial Products</Skill>
            </>
          }
        >
          <ul className="experience-bullets">
            <li>
              Presented financial and investment products, explaining available
              options to frontline banking clients and responding to service
              needs.
            </li>
            <li>
              Processed customer transactions with 97% accuracy using TD
              internal tools while following established banking procedures.
            </li>
            <li>
              Resolved escalated customer issues involving cheque negotiation,
              interest calculations, and account usage while maintaining an
              80% average on customer satisfaction.
            </li>
          </ul>
        </InformationCard>
      </div>
      <Contact />
    </div>
  );
}

export default Experiences;
