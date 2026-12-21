// Writes the 2026 case summaries, drafted from the case channels.
// Usage: node summaries-2026.js data/cases.json

const fs = require('fs');
const target = process.argv[2] || 'data/cases.json';
const cases = JSON.parse(fs.readFileSync(target, 'utf8'));
const D = 'https://drive.google.com/file/d/';
const G = 'https://docs.google.com/document/d/';

const S = {
  'usa-v-jordan': {
    title: 'United States of America v. Hashemite Kingdom of Jordan',
    subtitle: 'Use of force and violations of sovereignty',
    status: 'Closed',
    record: {
      'Instituted': '9 February 2026',
      'Bench': 'Justices cormac, Crosshair and David, assigned by Vice-President David on 10 February 2026',
      'Registrar': 'thor',
      'Procedure': 'Memorial of the United States filed 12 February 2026. The Secretariat sought leave to file an amicus curiae brief in support of the applicant.',
      'Decisions': 'Motion to dismiss as moot, acknowledged 30 March 2026',
      'Themes': 'Use of force; sovereignty; mootness on a party leaving the Organisation'
    },
    latest: 'The respondent was suspended and then departed the Organisation, and filed no response on the merits. The Court acknowledged a motion that the case had become moot and the proceedings were archived on 8 April 2026 without a decision on the merits. The Court did not reach the question whether the conduct alleged amounted to a use of force.',
    docs: [
      { title: 'Notice of Civil Filing of the United States of America', lang: 'EN', url: G + '1ys7iIkOy8e_v9K_5LAL221ANFZpkhaCaJayFc_T0LTQ/edit' },
      { title: 'Memorial of the United States of America', lang: 'EN', url: G + '1lvQXxBnRM0JWXH-nDG3C9hbTeumTNBcRjpVXk05pzPw/edit' }
    ]
  },

  'inquiry-270426': {
    title: 'Inquiry on the Application of the Veto Power to Admissions',
    subtitle: 'Whether the veto held by the permanent members extends to the admission of States',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '27 April 2026',
      'Petitioner': 'sapienz_a, Director of the Security Council',
      'Bench': 'The entire Court, assigned under President Donnchadh Ó Laoghaire and Vice-President David. Opinion authored by Justice BobJHawke.',
      'Registrar': 'thor',
      'Procedure': 'Written proceedings. No dissenting opinion was filed.',
      'Decisions': 'Advisory Opinion, 9 June 2026',
      'Themes': 'Powers of the permanent members; admission of States; scope of the veto'
    },
    latest: 'The petitioner put the question because an application by France had reached the Security Council and a permanent member had cast a negative vote, which the Council was treating as non-binding without knowing whether that treatment was correct. The Court was asked to settle whether the veto, phrased as applying to "any proposal", reaches the admissions process, which is administered separately from the political process. Before the opinion issued, the General Assembly and the Security Council amended the Charter to remove the right of veto on admissions, and the petitioner withdrew its interest. The Court delivered the opinion regardless, a decision having already been made.',
    docs: [
      { title: 'Petition of sapienz_a on the P5 veto and admissions', lang: 'EN', url: G + '1_3W8fts-Xdei7M95MznIqtdVW-q4spTQwxSkjb0e1fg/edit' },
      { title: 'Advisory Opinion of 9 June 2026 on the application of the veto power', lang: 'EN', url: D + '1cUjhz8GS0dJWp5GN0yrHmht4j2YmdaqY/view' }
    ]
  },

  'sapienz_a-v-united-nations': {
    title: 'sapienz_a v. United Nations',
    subtitle: 'Legitimacy of a declaration affecting the composition and proceedings of the Security Council',
    status: 'Decided',
    record: {
      'Instituted': '18 May 2026',
      'Bench': 'Justices Donnchadh Ó Laoghaire, FerrariLegends and cormac',
      'Procedure': 'The Secretary-General was represented by counsel; B_arontek appeared pro se for the Ethics Commission, that body being independent of the Secretariat. A motion for a temporary restraining order barring the nullification of Security Council proceedings was argued and refused.',
      'Decisions': 'Judgment, June 2026; Advisory Opinion, 27 June 2026',
      'Themes': 'Composition of the Security Council; permanent and non-permanent seats; validity of a sitting of permanent members alone'
    },
    latest: 'The Court accepted that Article 9(II) names the permanent members without qualification or term limit, and that Articles 9(III) and (IV) confine term limits expressly to non-permanent members. It declined to decide in the contentious proceedings whether a sitting composed solely of permanent members satisfies the composition requirements for the conduct of valid business, holding that question unnecessary to the principal issue and observing that it is not for the Court to legislate by judgment. Recognising that the question was closely connected to the relief sought and of continuing importance, the Court then issued a separate Advisory Opinion on 27 June 2026 giving authoritative guidance on it.',
    docs: [
      { title: 'Petition of sapienz_a', lang: 'EN', url: G + '1KQhRpINWsxgTTkXxoi1dhj2QRQliAuYZ0NuBQMqg0os/edit' },
      { title: 'Judgment', lang: 'EN', url: D + '1uQsfvUWbx5LlEwyNCoklNMlWij83c1CX/view' },
      { title: 'Advisory Opinion of 27 June 2026', lang: 'EN', url: D + '1YrzNsIH_GlJaUwpyxQ1SJl7dE-9cgl3-/view' }
    ]
  },

  'antarctica-v-united-nations': {
    title: 'Kingdom of Antarctica v. United Nations',
    subtitle: 'Attendance of a suspended Member State at United Nations proceedings',
    status: 'Decided',
    record: {
      'Instituted': '16 June 2026',
      'Bench': 'Justices Donnchadh Ó Laoghaire, FerrariLegends and ethan, assigned 18 June 2026',
      'Registrar': 'thor',
      'Procedure': 'Written proceedings. The respondent did not contest the case except as to three of the remedies sought. The parties conferred and agreed a stipulated disposition, which the Court adopted.',
      'Decisions': 'Judgment, 3 July 2026',
      'Themes': 'Article 3(XII) and 3(XIII) of the Charter; rights and privileges of membership; enforcement of a Security Council suspension'
    },
    latest: 'Germany attended the Europe Summit of June 2026 while an active Security Council suspension was in force. The respondent accepted that two of the remedies sought were moot, Germany having been restored to full membership, and the petitioner withdrew a third, censure of the Secretary-General being the competence of the General Assembly and the Security Council under Article 13(VI) and not of the Court. The petitioner maintained that mootness of prospective relief does not extinguish the Court\u2019s power to find what occurred. Adopting the remedies stipulated by the parties, the Court confirmed the attendance, held that attendance at United Nations proceedings, including non-institutional summits, is a right and privilege of membership within the meaning of Article 3(XII) and is therefore suspended with it, and compelled the Secretariat to enforce the terms of any future suspension without exception until an instrument of restoration issues under Article 3(XIII).',
    docs: [
      { title: 'Petition of the Kingdom of Antarctica', lang: 'EN', url: G + '1IxXy2d4GL8NAKrqQ3mUwWhHaH21aiawL7EMivAMYExI/edit' },
      { title: 'Judgment of 3 July 2026', lang: 'EN', url: D + '1z4LSFdGOe4RbcgZmXrqA5sw9daA568Uz/view' }
    ]
  },

  'inquiry-180726': {
    title: 'Request for an Advisory Opinion (Kingdom of Spain)',
    subtitle: 'The Conventions on the Law of Treaties and on Diplomatic Relations and Consular Functions',
    status: 'Withdrawn', type: 'advisory',
    record: {
      'Instituted': '18 July 2026',
      'Petitioner': 'Kingdom of Spain. Counsel on record: generalvicenteg',
      'Procedure': 'Voting on whether to hear was ended early because the petitioner sought immediate relief. Two of three Judges had voted to accept. No bench was assigned before the petition was retired.',
      'Decisions': 'Withdrawn, 18 July 2026',
      'Themes': 'Provisional measures; adoption of conventions pending an opinion'
    },
    latest: 'The petitioner applied for provisional measures suspending consideration by the General Assembly of both Conventions until the requested opinion had been given, the scope of the opinion being capable of affecting the manner of their adoption. On reviewing both texts the same day, the Kingdom of Spain retired the petition in its entirety, the questions submitted being answered within the Conventions themselves.',
    docs: []
  },

  'united-nations-v-weddy1-et-al': {
    title: 'United Nations v. weddy1 and others',
    subtitle: 'First criminal prosecution brought before the Court',
    status: 'Closed',
    record: {
      'Instituted': '25 July 2026',
      'Prosecution': 'Chief Prosecutor Francis',
      'Bench': 'The entire Court, assigned by President cormac on 26 July 2026',
      'Procedure': 'The Court had no rules of criminal procedure in force and proceeded on the footing that it would look to the practice of the International Criminal Court until its own were settled.',
      'Decisions': 'Discontinued 4 October 2026 and dismissed',
      'Themes': 'Criminal jurisdiction; arrest warrants; rules of procedure and evidence'
    },
    latest: 'The prosecution applied for arrest warrants. The Court held that it has no legal authority to issue them, and the question was raised whether the precedent should be created or the power sought from the General Assembly. Proceedings were paused while the Court settled its rules. Responsibility for the prosecution passed to the INTERPOL Special Prosecutors on 5 August 2026, who discontinued it on 4 October. The case was dismissed without any charge being tried.',
    docs: []
  },

  'ukraine-v-russia': {
    title: 'Ukraine v. Russian Federation',
    subtitle: 'Proceedings withdrawn before a bench was assigned',
    status: 'Withdrawn',
    record: {
      'Instituted': '27 July 2026',
      'Procedure': 'Counsel entered an appearance for the respondent and asked that the proceedings be made public, a matter the Court noted lies in its discretion under Article 47. No bench was assigned.',
      'Decisions': 'Withdrawn, 27 July 2026',
      'Themes': 'Publicity of proceedings; discontinuance'
    },
    latest: 'The applicant withdrew the case on the instruction of its government on the day proceedings were accepted, before justices were assigned. The Court confirmed on 28 July that the withdrawal was of the case itself and not merely of counsel.',
    docs: [
      { title: 'Petition of Ukraine', lang: 'EN', url: G + '19ccj4VMi3MZttYp0lPZ5XXjPil5F9BsQOSGX27tFQFU/edit' }
    ]
  },

  'prosecutor-v-dprk': {
    title: 'United Nations v. Democratic People\u2019s Republic of Korea',
    subtitle: 'Indictment in the situation in North Korea',
    status: 'Closed',
    record: {
      'Instituted': '28 July 2026',
      'Prosecution': 'Chief Prosecutor Francis, with gameroli1337 as co-counsel',
      'Defence': 'Lead counsel pontifex, for the Ministry of Foreign Affairs of the respondent',
      'Bench': 'The entire Court, assigned by President cormac on 28 July 2026',
      'Procedure': 'Disclosure by the prosecution 22 August 2026, under the practice of the International Criminal Court pending the Court\u2019s own rules. The defence did not discharge its disclosure obligations within the time allowed and was put to proceeding without evidence.',
      'Decisions': 'Dismissed 7 September 2026',
      'Themes': 'Criminal sanctions available to the Court; appointment of the Chief Prosecutor; disclosure'
    },
    latest: 'The defence pressed two points the Court did not resolve: that the instruments empower the Court to "impose measures" and "issue binding sanctions" without specifying any, so that the sanctions available on conviction were unknown; and that the appointment of the Chief Prosecutor had not followed the Establishment of the Prosecutor\u2019s Office Resolution, which requires approval by simple majority of both the General Assembly and the Security Council. The respondent dissolved before trial and its counsel withdrew. The prosecution declined to proceed and the President dismissed the case.',
    docs: [
      { title: 'Indictment', lang: 'EN', url: G + '11LhMcLDEb9qwAin1M0kztF1D9rEHYUJVKZcjvIYpuss/edit' },
      { title: 'Disclosure of the Prosecution', lang: 'EN', url: G + '1WlPwFtZrbMhujekxfaDjxNpxIBxX4E1_bpaeWFLuLdI/edit' },
      { title: 'International Humanitarian Law Resolution 2026', lang: 'EN', url: G + '1mGD9o10qzVrO6-DENpFw1ibtVATXEMXjFiSBrSDMwq0/edit' }
    ]
  },

  'russia-v-jordan': {
    title: 'Russian Federation v. Hashemite Kingdom of Jordan',
    subtitle: 'Application for provisional measures concerning a treaty of deployment',
    status: 'Withdrawn',
    record: {
      'Instituted': '28 July 2026',
      'Bench': 'The entire Court save one Justice, assigned by President cormac on 28 July 2026. Vice-President FerrariLegends recused himself.',
      'Procedure': 'An application for provisional measures was put to the Court with a maximum of twelve hours for decision. The Court directed that notice be given to Ukraine of its right to intervene under Article 63. The Court noted that an application for provisional measures is ordinarily heard ex parte, but did not oppose a counter-memorial touching the requirements for the measure.',
      'Decisions': 'Withdrawn, 29 July 2026',
      'Themes': 'Provisional measures; intervention under Article 63; registration of treaties'
    },
    latest: 'The respondent opposed the injunction on the grounds that it would hinder the preliminary stages of an armed conflict, that the application was an attempt to gain advantage by procedure, and that the treaty in question remained valid, having been deposited with the depository holding final authority over registration. The Court warned a party against approaching Justices privately about the case. The applicant withdrew before the application was determined.',
    docs: [
      { title: 'Application of the Russian Federation', lang: 'EN', url: D + '1ZLX7d93upJ3sK28QgDXArCyMEufVWqAL/view' }
    ]
  },

  'inquiry-310826': {
    title: 'Inquiry on the International Legal Personality of the Holy See',
    subtitle: 'Whether the Holy See possesses international legal personality',
    status: 'Closed', type: 'advisory',
    record: {
      'Instituted': '31 August 2026',
      'Petitioner': 'United Nations. Counsel on record: poIyzop',
      'Interveners': 'Kingdom of Norway and Kingdom of Spain, interventions accepted 2 September 2026',
      'Bench': 'The entire Court, assigned by President cormac on 31 August 2026',
      'Decisions': 'Dismissed as moot, 7 September 2026',
      'Themes': 'International legal personality; standing of non-State entities'
    },
    latest: 'The petitioner invited interventions rather than making an opening statement, and both interveners filed written statements. Before the petitioner filed its own evidence, the underlying veto was overridden. An intervener submitted that the inquiry no longer had a basis; the Court answered that its jurisdiction does not cease where legislation begins, but the matter was pressed no further and the President dismissed it as moot.',
    docs: [
      { title: 'Petition on the International Legal Personality of the Holy See', lang: 'EN', url: G + '1F3ox2vuC80YXLPgIWnxWsWoXoSXOFojtmObDBzL5obY/edit' },
      { title: 'Application of the Kingdom of Norway to Intervene', lang: 'EN', url: G + '1Tf8iJnOmfzCDx3eeX8jqbxOlCmMAswqy4QHVyuKm_8k/edit' },
      { title: 'Application to Intervene and Written Statement of the Kingdom of Spain', lang: 'EN', url: G + '1H-JsKXSCRjb56ejXsVwaygJ5eVUVGOm5maN1arlpWc4/edit' }
    ]
  },

  'inquiry-150926': {
    title: 'Inquiry on the Term Limits of the Secretary-General',
    subtitle: 'The meaning of "full terms" in the Charter',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '15 September 2026',
      'Petitioner': 'sapienz_a',
      'Bench': 'The entire Court, assigned by President cormac on 15 September 2026',
      'Registrar': 'justin, Acting Registrar',
      'Procedure': 'Written proceedings. The petitioner rested on the brief.',
      'Decisions': 'Advisory Opinion, September 2026',
      'Themes': 'Term limits; what counts as a full term; eligibility after resignation'
    },
    latest: 'The Charter does not specify what a "full term" means for the purposes of the limit on the Secretary-General. The petitioner, then in office, put the question because on one reading an office-holder could resign shortly before the end of a term and so restore eligibility, and asked the Court to set a binding interpretation rather than leave the point to practice. The Court delivered its opinion and the proceedings were archived on 27 September 2026.',
    docs: [
      { title: 'Petition on the term limits of the Secretary-General', lang: 'EN', url: G + '1xPojog85ljBS9PBzws9sMxujKyX0j4i8zCjdtMiA73I/edit' }
    ]
  },

  'antarctica-v-new-zealand': {
    title: 'Kingdom of Antarctica v. New Zealand (2026)',
    subtitle: 'Whether the judgment of 2023 stands and whether the Ross Dependency claim revives',
    status: 'Decided',
    record: {
      'Instituted': '6 October 2026',
      'Bench': 'Justices cormac, ethan and KamlaPBisessar. Vice-President FerrariLegends and Justice proudjackpoop recused themselves.',
      'Registrar': 'Carter',
      'Procedure': 'Written proceedings with questions from the bench. An application for provisional measures was refused. The applicant objected that a judgment was being drafted before it had been heard in reply; the Court held that no party had been confined to allocated slots and that the failure to answer earlier submissions was foreseeable rather than a fundamental prejudice.',
      'Decisions': 'Provisional measures refused; Judgment, October 2026',
      'Themes': 'Effect of a prior judgment; Article IV of the Antarctic Treaty; acquisition of title by force'
    },
    latest: 'The applicant asked the Court to declare that the judgment of 2023 stands, that any residual claim of the respondent remains suspended on the same terms as its real-world counterpart, and that no title to the Ross Dependency may be acquired by ultimatum or force. It argued that a State admitted with the claims of its real counterpart takes those claims subject to Article IV of the Antarctic Treaty, which freezes them, and cannot take the claim while leaving the freeze behind. The respondent submitted that Article 4(1) fixes the status of claims as at 1959 to 1961 while Article 4(2) holds a claim in abeyance only so long as the Article is in force for that State, and asked the Court to depart from the factual observations of 2023 rather than to revise the judgment. The Court refused provisional measures and delivered judgment, the bench noting some differing opinions.',
    docs: [
      { title: 'Petition of the Kingdom of Antarctica', lang: 'EN', url: G + '1k6NIemZKle1uPkRJp77x2lgY7rjTlnyBBMzy-Nt_iBI/edit' },
      { title: 'Counter-Memorial of New Zealand', lang: 'EN', url: D + '1mIJn893pVyCrumwqpRllD1_L_uZ1W--Y/view' },
      { title: 'Further submissions of New Zealand', lang: 'EN', url: D + '1wPkwfil-N3PfKPqyzfg0OUtwgMP9FP3_/view' },
      { title: 'Judgment', lang: 'EN', url: D + '1jFA4lH4C4Xv7tQu9sPP96vuDHMuScVAt/view' }
    ]
  },

  'inquiry-wif-resolution': {
    title: 'Inquiry on the West Indies Federation Territorial Resolution',
    subtitle: 'Compatibility of the Resolution with Article 71 of the Charter',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '24 October 2026',
      'Referred by': 'The General Assembly and the Security Council jointly, under Article 71(IVc) of the Charter',
      'Bench': 'The entire Court',
      'Procedure': 'The West Indies Federation was invited to participate and was heard. The Vice-President called the hearing to order under Rule 36. The Court examined the make-up of the Federation, whether its islands are separate nations in a loose federation or constituent parts of one State, and the process by which it expands.',
      'Decisions': 'Advisory Opinion, November 2026',
      'Themes': 'Article 71 of the Charter; territorial resolutions; annexation by federation'
    },
    latest: 'This is the first matter referred to the Court jointly by the General Assembly and the Security Council under Article 71(IVc). The question was whether the West Indies Federation Territorial Resolution, which named several nations in an annexation provision, is compatible with the Charter. Deliberation ran into November, delayed by an expedited matter that the Court prioritised, and the opinion issued before the proceedings were archived on 27 November 2026.',
    docs: [
      { title: 'West Indies Federation Territorial Resolution', lang: 'EN', url: G + '1NdAaz7OPBP2DH9r143qKTHO1Tqd573vIR_Ko2PFGIPI/edit' }
    ]
  },

  'inquiry-011126': {
    title: 'Request for an Advisory Opinion (Kingdom of Spain)',
    subtitle: 'Interpretation of Article 14(V) of the Charter and the powers of the Secretary-General',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '1 November 2026',
      'Petitioner': 'Kingdom of Spain. Counsel on record: H.M. Alfonso XIV',
      'Bench': 'The entire Court, assigned by President cormac on 1 November 2026',
      'Registrar': 'justin, Acting Registrar',
      'Procedure': 'The application stood as the memorial. A deadline for interventions was set for 5 November and a letter from the Secretariat was accepted into the record. The hearing was called to order under Rule 36 by the Senior Judge.',
      'Decisions': 'Advisory Opinion, 14 November 2026',
      'Themes': 'Article 14(III) and 14(V); implied powers; statements of the Secretary-General on international tensions'
    },
    latest: 'The petitioner argued that where the Secretary-General holds a view on an international tension the Charter gives an exclusive mechanism, Article 14(III), under which the matter is brought to the attention of the Security Council, and that acting outside it exceeds the office. Against a strict literal reading it invoked the reasoning of the Reparation for Injuries opinion of 1949, under which the Organisation and its organs hold powers necessarily implied as essential to the performance of their duties. The Court delivered its opinion on 14 November 2026. The petitioner observed afterwards that the Organisation had in any event reformed the Charter.',
    docs: [
      { title: 'Request for an Advisory Opinion of the Kingdom of Spain', lang: 'EN', url: G + '1FfPTQ6NtRQZq8ZqrqY2u1pMTcBnbtL0EtJqW8F0COeI/edit' },
      { title: 'Advisory Opinion of 14 November 2026', lang: 'EN', url: D + '1_MWZjdwd7hicPD5V662rBqX0xcZmxbQP/view' }
    ]
  },

  'prosecutor-v-obvelt': {
    title: 'United Nations v. obvelt',
    subtitle: 'Indictment in the situation in France',
    status: 'Closed',
    record: {
      'Instituted': '5 November 2026',
      'Case reference': 'ICJ-ICPO-03-2026(2)',
      'Prosecution': 'INTERPOL Special Prosecutor gameroli1337',
      'Defence': 'Counsel M_etrics',
      'Bench': 'The entire Court save the President, assigned 6 November 2026, with the Vice-President leading',
      'Procedure': 'No pre-trial chamber was appointed for eleven days. On 16 November the Senior Judge, acting in the absence of the President and Vice-President under Rule 10, appointed himself to the pre-trial chamber under Rule 38 and apologised to the parties on behalf of the Court.',
      'Decisions': 'Discontinued by the prosecution, 16 November 2026',
      'Themes': 'Indictment without attached evidence; disclosure; pre-trial procedure'
    },
    latest: 'The defence objected that the indictment had been filed with no evidence attached and that its requests for a discovery timeline went unanswered, and gave notice of a motion for default judgment and then for dismissal, there being no case to answer without a warrant or disclosure. The Court asked repeatedly whether the prosecution intended to seek a summons or a warrant; it did not. On the day the pre-trial chamber was finally constituted, the prosecution discontinued, the matter having been referred with little information and the issuing officer having since resigned.',
    docs: [
      { title: 'Indictment', lang: 'EN', url: G + '1sQZMwZK9UIui2i3lf0ypTsTexu_UUJIWSfOSICCqiKE/edit' }
    ]
  },

  'russia-v-united-nations': {
    title: 'Russian Federation v. United Nations',
    subtitle: 'Procedural legality of the decision of the Security Council to suspend the Russian Federation',
    status: 'Closed',
    record: {
      'Instituted': '11 November 2026',
      'Bench': 'The entire Court, assigned by Vice-President FerrariLegends on 11 November 2026',
      'Registrar': 'Neutinthem',
      'Respondent': 'United Nations. Agent justin, who gave notice of his resignation effective 14 November 2026; counsel M_etrics thereafter',
      'Procedure': 'The Court ordered the respondent to file a counter-memorial or preliminary objections within five days. Preliminary Objections were filed on 13 November 2026.',
      'Decisions': 'Closed as moot, 14 November 2026',
      'Themes': 'Suspension of a Member State; procedural legality of a Security Council decision'
    },
    latest: 'The respondent filed Preliminary Objections to the application. Before they were determined, the suspension of the applicant was lifted, and the parties agreed there was nothing left for the Court to decide. The proceedings were archived the same day without a ruling on the procedural legality of the suspension.',
    docs: [
      { title: 'Application Instituting Proceedings of the Russian Federation', lang: 'EN', url: G + '1BoBXs-Rt7YvrfU67PKfXYB2ZOKD38IRk9BWq_xawF_A/edit' },
      { title: 'Preliminary Objections of the United Nations', lang: 'EN', url: G + '1ENmTFY1Copd-7gyndvYrcqBw8EeePBGtyfvzdzPmUg0/edit' }
    ]
  }
};

let n = 0;
for (const c of cases) {
  const key = c.archive && c.archive.channel;
  const s = key && S[key];
  if (!s) continue;
  c.title = s.title;
  c.subtitle = s.subtitle;
  c.status = s.status;
  if (s.type) c.type = s.type;
  c.record = { ...s.record, 'Proceedings': `${c.archive.messages} messages on the record, ${c.archive.opened} to ${c.archive.lastActivity}` };
  c.latestDevelopment = s.latest;
  if (s.docs.length) c.documents = s.docs;
  n++;
}

fs.writeFileSync(target, JSON.stringify(cases, null, 2) + '\n');
const written = cases.filter(c => !/has not yet been prepared/.test(c.latestDevelopment)).length;
console.log(`${n} of the 2026 cases written up; ${written} of ${cases.length} cases now carry a written record.`);
