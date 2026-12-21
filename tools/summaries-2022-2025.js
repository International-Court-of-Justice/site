// Writes the 2022, 2024 and 2025 case summaries, drafted from the case
// channels. The 2023 volume is curated by hand and is not touched here.
// Usage: node summaries-2022-2025.js data/cases.json

const fs = require('fs');
const target = process.argv[2] || 'data/cases.json';
const cases = JSON.parse(fs.readFileSync(target, 'utf8'));
const D = 'https://drive.google.com/file/d/';
const G = 'https://docs.google.com/document/d/';

const S = {
  /* ---------------------------------------------------------------- 2022 */

  'malaysia-v-sarawak': {
    title: 'Malaysia v. Sarawak',
    subtitle: 'Compliance with the war terms ratified by the Department of Political Affairs',
    status: 'Decided',
    record: {
      'Instituted': '21 October 2021',
      'Bench': 'President Gshock and Vice-President generalvicenteg presiding over the Court; two further Justices assigned',
      'Registrar': 'ThomasDWhite, later McMary',
      'Agents': 'Malaysia represented by joe hashish and avisg; Sarawak by Kenny and co-counsel',
      'Procedure': 'Written brief followed by oral submissions. The petitioner moved to dismiss the respondent\'s arguments as irrelevant to the terms in issue; the respondent contended that its present activity and group structure were outside the scope of the terms.',
      'Decisions': 'Judgment, 13 December 2021',
      'Themes': 'War terms; territorial claims; change of government structure; suspension from the General Assembly'
    },
    latest: 'Malaysia alleged that Sarawak had failed to comply with the war terms ratified by the Department of Political Affairs following the Sarawak v. Malaysia war. The Court found Sarawak in violation of terms 1 and 3, holding that its continued claim to the City of Kuching and its transition to a military junta after the close of the war demonstrated non-compliance. The Court unanimously issued Sarawak a four-week suspension from the United Nations General Assembly. The proceedings were archived on 16 December 2021. Counsel for the respondent placed on record its disagreement with the Court\'s treatment of war terms that reach a party\'s internal structure, a question the judgment did not resolve in general terms.',
    docs: [
      { title: 'Case Brief of Malaysia', lang: 'EN', url: G + '1Y9Dk0aFXDBhr0MZvZeqksZYq_h_3iANPQ6fl9Vqtj-c/edit' },
      { title: 'Sovereignty Act of 2019, cited in argument', lang: 'EN', url: G + '1DZWtQ_2_CIc_r0mp8yXI3wDL-Yap7CYA-ir8HGn10Co/edit' },
      { title: 'Document filed in the proceedings', lang: 'EN', url: D + '1e_R8VjH89BVMOvz8AJ9jEo4ho8bsJuDu/view' },
      { title: 'Document filed in the proceedings', lang: 'EN', url: G + '1BGU3EPtxDOD6TpmJUixlXXhTn4IH5ewCrbbJYWlXmIY/edit' }
    ]
  },

  'inq-03-11-2021': {
    title: 'Inquiry of 3 November 2021',
    subtitle: 'Power of the Group Administration to alter organs of the United Nations',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '6 November 2021',
      'Petitioner': 'Lewis Daugherty',
      'Bench': 'The entire Court, less those recused, assigned by President Gshock on 6 November 2021. A further Justice was assigned in December to bring the matter to an opinion.',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'Written and oral submissions over two months, with the Rome Statute and the practice of the Department of Legal Affairs cited on both sides. The petitioner twice pressed the Court to proceed to an opinion.',
      'Decisions': 'Ruling, 6 January 2022',
      'Themes': 'Independence of the judicial organs; separation of the Group Administration from the General Assembly; removal and reassignment of members'
    },
    latest: 'The inquiry asked whether members of the Group Administration should have the power to alter organs of the United Nations — moving, removing, dismissing, kicking or banning members, or changing their responsibilities, structure or existence — in situations that are not dire or emergent, and whether that power extends to the International Court of Justice and the International Criminal Court. In argument the Vice-President observed that allowing organs to be altered without reference to the General Assembly would leave that body without purpose, and that a power to alter the judicial organs would undermine their independence by permitting a veto over judges who did not decide as the Administration wished. The Court delivered its ruling on 6 January 2022.',
    docs: [
      { title: 'Ruling of 6 January 2022 in the Inquiry of 3 November 2021', lang: 'EN', url: G + '17rvr47Gj4O__4S5rWcr54fw0eLXl9tHUYZSbwoaqQoQ/edit' },
      { title: 'Rome Statute, as cited in the proceedings', lang: 'EN', url: G + '10dDC7D-TPyCwUSH6sauaL5e3IwzBjtxQn4_xs9jEIVQ/edit' },
      { title: 'Instrument cited in argument', lang: 'EN', url: G + '1qkksyW7j-bmDGuqx8Vt5yqWwdnsRa_aX_KhfruX8Cfc/edit' }
    ]
  },

  'sergeiskoropadski-v-croatia': {
    title: 'SergeiSkoropadski v. Croatia',
    subtitle: 'Ownership of development assets transferred with a group',
    status: 'Closed',
    record: {
      'Instituted': '22 February 2022, on a filing of 12 February 2022',
      'Case number': '2022/TC/CR/001',
      'Bench': 'Justices CourageInParliament, Skillz and one further Justice. Justice 铝 assumed the presidency of the case on 28 February 2022 and removed one member of the bench.',
      'Registrar': 'McMary',
      'Agents': 'The respondent was represented by Wafflestroop and later by counsel of its own naming',
      'Procedure': 'Written filing and examination of the parties by the bench. The Court put questions on which assets the applicant had himself made, and distinguished the mesh of the disputed equipment from its textures and assembly.',
      'Decisions': 'None delivered',
      'Themes': 'Ownership of assets acquired with a group; textures and assembled kits; evidence of authorship'
    },
    latest: 'The applicant complained that uniforms, equipment, textures and a map of his authorship were in use by a group that the respondent had acquired from a third party. The respondent accepted that it was using material it had not made, said it had not known the assets were the applicant\'s when the group changed hands, and offered to replace the textures and remove the disputed building, while contending that the underlying meshes had been bought from their original creator and that assembly of a kit does not create a right in it. The Court announced on 9 March 2022 that it would come to a decision. No decision was ever delivered, and the matter was recorded as closed on 22 July 2022.',
    docs: [
      { title: 'Notice of Filing of SergeiSkoropadski', lang: 'EN', url: G + '1AHAdI31fR9S8yTxklFY1CmdRgr9mU_RifbG-ygLRZvY/edit' }
    ]
  },

  'ticket-0329': {
    title: 'Appeal against a ruling of the Department of Political Affairs',
    subtitle: 'Casus belli and the standing of a confederation',
    status: 'Closed',
    record: {
      'Instituted': '24 March 2022; petition filed 26 March 2022',
      'Bench': 'Three Justices assigned by the Registry',
      'Registrar': 'McMary',
      'Procedure': 'Written petition and argument on the casus belli relied on by the Department of Political Affairs and on the effect of a confederation on the parties\' standing. The appellant applied to have the whole bench withdrawn and replaced, citing mismanagement and a conflict of interest; the President and Vice-President refused the application, finding no urgent or convincing reason to dismiss the sitting Justices.',
      'Decisions': 'Closed without judgment, 21 June 2022',
      'Themes': 'Appellate review of the Department of Political Affairs; casus belli; conflict of interest on the bench'
    },
    latest: 'The appellant challenged a ruling of the Department of Political Affairs on the casus belli underlying its war, arguing that the status of the Kingdom and of the confederation on which the casus belli rested were separate questions. After the application to replace the bench was refused the Justices agreed to confer and deliver a judgment, but the underlying departmental cases had by then been closed for several months. On 21 June 2022 the Court closed the proceedings on that ground without reaching a judgment.',
    docs: [
      { title: 'Petition appealing the ruling of the Department of Political Affairs', lang: 'EN', url: G + '1Dv9UbxDtTom_fXGn3Q_kIIaZr9MEvhtGgLyyS9Gdy0s/edit' }
    ]
  },

  'benjaminmckinnel-appeal': {
    title: 'In re BenjaminMcKinnel',
    subtitle: 'Appeal against a permanent ban, on the attribution of a copied place',
    status: 'Closed',
    record: {
      'Instituted': '26 April 2022',
      'Case number': '2022/TC/AP/001',
      'Bench': 'Justices McMary, CourageInParliament and one further Justice; Justice McMary presiding',
      'Registrar': 'McMary',
      'Agents': 'The appellant was represented by HugoML; the International Criminal Court Prosecutor\'s Office contested the appeal',
      'Procedure': 'Briefs were ordered within twenty-four hours of acceptance, to be followed by a pre-trial stage. Evidence was entered on the record and a witness, the owner of the place in question, was called and examined on whether the appellant had supplied it.',
      'Decisions': 'None delivered; appeal resolved elsewhere',
      'Themes': 'Attribution of a copied place; witness evidence; appellate jurisdiction over permanent bans'
    },
    latest: 'The appellant did not dispute the provenance of the place said to have been copied, but asked the Court to clear his name of any part in its development; whether the place had itself been stolen was left as a matter for its owner to pursue separately. The witness confirmed that he had built the place himself and had not received it from the appellant. The presiding Justice left the bench on 12 May 2022 and no replacement was appointed. The appeal proceeded instead through the Permanent Ban Appeals Server, where it was accepted, and the Court recorded the case as closed on 21 May 2022.',
    docs: [
      { title: 'Notice of Appeal of BenjaminMcKinnel', lang: 'EN', url: G + '1H467sgo4uRKywCIpAfnM3nYeU3CVIaZoaVZnWmFiA_o/edit' }
    ]
  },

  'inquiry-15052022': {
    title: 'Inquiry of 15 May 2022',
    subtitle: 'Whether a form of address used deliberately warrants a ban',
    status: 'Closed', type: 'advisory',
    record: {
      'Instituted': '16 May 2022',
      'Petitioner': 'The Secretariat',
      'Bench': 'All Justices',
      'Clerk': 'McMary',
      'Procedure': 'The petition was taken in the voting chamber of the Court. The inquiry was put and answered in the channel in a single sitting; no written opinion followed.',
      'Decisions': 'None delivered',
      'Themes': 'Conduct of members; intent as a condition of sanction'
    },
    latest: 'The Secretariat asked whether addressing another member by the wrong pronouns is conduct warranting a ban. The view taken in the sitting was that it is where done deliberately, and that a member who did not know is not liable. No written opinion was issued and the channel was archived.',
    docs: []
  },

  'the-netherlands-v-undpa': {
    title: 'The Kingdom of the Netherlands v. United Nations Department of Political Affairs',
    subtitle: 'Replacement of coordinators and the voiding of a raid',
    status: 'Decided',
    record: {
      'Instituted': '11 July 2022, heard from 14 July 2022',
      'Bench': 'Justices B_arontek, Routledge and one further Justice were assigned on 14 July 2022; Justices Apple Juice Fan and Donnchadh Ó Laoghaire were assigned later, the applicant having warned that the departmental case would be reopened if no timely opinion issued. Judgment delivered in the presence of Justices WilliamBlackwood, proudjackpool and Donnchadh_McGrath.',
      'Registrar': 'generalvicenteg',
      'Agents': 'TheDutch16 for the Kingdom of the Netherlands; redneck weeb for the Department of Political Affairs, the Under-Secretary-General being absent',
      'Procedure': 'Notice of appeal, oral submissions from both agents over several evenings, and exhibits filed on the record. A draft judgment was circulated to the assigned Justices before delivery.',
      'Decisions': 'Judgment, 29 July 2022 — appeal dismissed in whole',
      'Themes': 'Article 3 of the Model DPA Operations Resolution; power of assignment and dis-assignment; voiding of an event; inspection of personal devices'
    },
    latest: 'The Kingdom of the Netherlands contended that the Under-Secretary-General of the Department of Political Affairs had violated Article 3, Section 1 of the Model DPA Operations Resolution by replacing the coordinators of a raid and then voiding it. The Court disagreed, holding that Article 3, Section 5 permits the Under-Secretary-General to take over final decision-making where a participating party questions the primary coordinators\' decision, and dismissed the appeal in whole. The Court placed on record that it accepted the applicant\'s submission that the original coordinators had not been given enough time to reach a proper conclusion on the deduction of kills: within the space of one minute the Under-Secretary-General moved from requesting their replacement to declaring the raid void. It nonetheless held that the original decision to void the raid should not be overturned on account of those errors. The Court also noted a submission that inspection of a member\'s personal devices lies beyond the scope of the Organisation and its Charter. The proceedings were archived on 30 July 2022.',
    docs: [
      { title: 'Notice of Appeal of the Kingdom of the Netherlands', lang: 'EN', url: G + '1GVz18I9-vfr8JULCNqEmGoyKL4JRyOiYAhFxaZdeOlc/edit' },
      { title: 'Exhibit filed in the proceedings', lang: 'EN', url: D + '1PTRCe3honL2RAMeodfHAxYnJT2bME9Xn/view' },
      { title: 'Exhibit filed in the proceedings', lang: 'EN', url: D + '1MZZaNwtWB0BN5Ck4gbnMjgj_wGzAyZ1A/view' },
      { title: 'Exhibit filed in the proceedings', lang: 'EN', url: D + '1fdFjWXPnDkyRdVkjNeVYdR9WabO_ZOu6/view' }
    ]
  },

  'austria-v-czechia': {
    title: 'Austria v. Czechia',
    subtitle: 'Scope of a war term restricting the conduct of foreign relations',
    status: 'Withdrawn',
    record: {
      'Instituted': '31 October 2022',
      'Bench': 'All Justices not recused',
      'Registrar': 'generalvicenteg',
      'Agents': 'hastings for Austria; ZipurJiaple appearing for Czechia',
      'Procedure': 'Opening submissions from both parties, with the evidence filed in the originating ticket. The Court twice warned the parties to speak only when called on.',
      'Decisions': 'Case dropped, 13 November 2022',
      'Themes': 'Construction of war terms; formal treaties against informal contacts; casus belli'
    },
    latest: 'Austria alleged repeated breaches of the war terms imposed after its victory and asked the Court to suspend Czechia. The term in issue provided that Czechia could not form foreign relations or treaties with other nations without Austrian consent for six months. Austria read it as covering any meeting or discussion of terms; Czechia answered that it reaches only the signature of a formal treaty registered with the Department of Political Affairs, and not informal meetings, agreements or statements, and that Austria was seeking complete control of its internal affairs. Czechia also contended that the declaration of war itself had violated the applicable casus belli, which Austria said the Department had already found to be in order. Before the Court heard the point, the respondent\'s agent was removed from office in Czechia and Austria dropped the case. The proceedings were archived on 13 November 2022.',
    docs: []
  },

  /* ---------------------------------------------------------------- 2024 */

  'us-v-united-nations': {
    title: 'United States of America v. United Nations',
    subtitle: 'The Peacekeeping Initiative Resolution and the declaration of a humanitarian crisis',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '10 July 2024',
      'Petitioner': 'Bright_Ideas, for the United States',
      'Bench': 'The entire Court. Opinion authored by Justice Zeleron and Justice Charlie after deliberation and consensus, signed by President Donnchadh_McGrath.',
      'Registrar': 'Apple Juice Fan',
      'Agents': 'lewis for the United Nations',
      'Procedure': 'Extended written exchange. The Court asked at the outset what evidence supported the claim that the Department of Peace Operations was undermining Afghanistan by declaring a humanitarian crisis, and why the matter was not before the International Criminal Court. The respondent argued the petition should be dismissed for want of standing; the petitioner answered that a formal statement of the Afghan government, whatever its format, expressed that State\'s position.',
      'Decisions': 'Advisory Opinion, 20 August 2024',
      'Themes': 'Chapter VIII of the Charter; authority of the Security Council over peacekeeping; standing; declarations of humanitarian crisis'
    },
    latest: 'The question was whether the Peacekeeping Initiative Resolution is consistent with Chapter VIII of the Charter, and whether the Department of Peace Operations may declare a humanitarian crisis and deploy on that basis. The respondent\'s case was that the Resolution does not usurp the role of the Security Council but complements it, the Council retaining ultimate authority to withdraw peacekeeping forces. Much of the argument turned on the precedents cited for prior authorisations, two of which the petitioner showed to be a failed resolution and a withdrawn motion. The Court delivered its advisory opinion on 20 August 2024 and the case was resolved the same day. The proceedings were archived in September 2024.',
    docs: [
      { title: 'Inquiry submitted by Bright_Ideas', lang: 'EN', url: G + '1mDAgXJRTcH4-Kl64MjI2LQx6ijPZGhVEB8pkl5QrFRk/edit' },
      { title: 'Advisory Opinion of 20 August 2024', lang: 'EN', url: D + '1HsUGPcHx7P9Cl-w0Uv-UuTOiqjL2EhUC/view' }
    ]
  },

  'b_arontek-inquiry': {
    title: 'Inquiry on the Role and Powers of the President of the Security Council',
    subtitle: 'Whether the President may sit as a voting representative and adopt the rules of procedure alone',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '10 July 2024',
      'Petitioner': 'B_arontek, appearing for himself',
      'Bench': 'The entire Court. Opinion authored by Justice Zeleron after deliberation and consensus, signed by President Donnchadh_McGrath. A dissenting opinion was filed by Justice Ferrarilegends and attached to the opinion.',
      'Registrar': 'Apple Juice Fan',
      'Procedure': 'Examination of the petitioner by Justice charlie and Justice Deefee, directed at what the petitioner meant by a nation presidency, whether any earlier President had also sat as a voting representative, and how the real Security Council adopts its rules of procedure.',
      'Decisions': 'Advisory Opinion, 26 July 2024, with dissent',
      'Themes': 'Selection of the President; nation presidencies; unilateral adoption of the rules of procedure; independence of the Council\'s leadership'
    },
    latest: 'The petitioner\'s complaint arose when the President of the Security Council also sat as the representative of a member State and voted on resolutions, which the petitioner said no previous President had done, and had proposed to move to nation presidencies on the real-world model. In examination the petitioner accepted that the substantial concern was not that the President may also vote, but that the President may alter the rules of procedure alone when those rules themselves fix how the President is chosen — the real Council\'s rules being adopted by the Council itself. The Court delivered its advisory opinion on 26 July 2024. Justice Ferrarilegends dissented, and the dissent is appended to the opinion.',
    docs: [
      { title: 'Inquiry of B_arontek on the role and powers of the President of the Security Council', lang: 'EN', url: G + '18WKAy8Nku6tEjONSXQVL7Xw5zlBtmAiyLEJUGV9LF58/edit' },
      { title: 'Advisory Opinion of 26 July 2024, with the dissenting opinion of Justice Ferrarilegends', lang: 'EN', url: D + '18ecV2-Rbm_XzxVYs1NkTfkFmw8pakM4I/view' }
    ]
  },

  /* ---------------------------------------------------------------- 2025 */

  'carlemiimannerheim-inquiry': {
    title: 'Inquiry on Article 14, Part V of the Charter',
    subtitle: 'Conduct of the Secretary-General in the admission of an applicant State',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '9 January 2025',
      'Petitioner': 'CarlEmiIMannerheim, appearing for himself',
      'Bench': 'The entire Court. Opinion delivered by Justice Faisal on behalf of the Court.',
      'Registrar': 'yalta, later yoza',
      'Procedure': 'The Court asked the petitioner to set out the Charter provision relied on and to show where the wrongdoing had occurred, observing that an interpretation of the Charter cannot rest on alleged wrongdoing that has not been made out. A judgment was drafted and approved before delivery.',
      'Decisions': 'Advisory Opinion, 28 January 2025',
      'Themes': 'Article 14, Part V; neutrality of the Secretary-General; endorsement of applicant States; canvassing of votes'
    },
    latest: 'The petitioner said the Secretary-General had acted contrary to the Charter by meeting an applicant State, publicly supporting its entry, calling on other nations to vote in favour and announcing that support publicly, while a State of the same name already sat in the Organisation. The Court\'s opinion recommends that the Secretary-General not interfere in the admission process by supporting or encouraging an applicant. On delivery the Court clarified that endorsements are permitted only where made in good faith, that is to promote or improve the community, and only in respect of vacant countries rather than replacements for a State already seated. The petitioner asked that the position be written into the Charter, and an amendment was said to be forthcoming. The proceedings were archived on 30 January 2025.',
    docs: [
      { title: 'Petition of CarlEmiIMannerheim', lang: 'EN', url: G + '1j0ZAiA_t1v8a4xn1l5y3onW-ggQQLoPdP6VnPks_eN8/edit' },
      { title: 'Advisory Opinion of 28 January 2025 on Article 14, Part V of the Charter', lang: 'EN', url: D + '1izcKICoD-haS5iToLWcOCkjTP1Jx6oRc/view' }
    ]
  },

  'turkmenistan-v-united-nations': {
    title: 'Republic of Turkmenistan v. United Nations',
    subtitle: 'War terms requiring representation and voting by another State',
    status: 'Closed',
    record: {
      'Instituted': '17 January 2025',
      'Bench': 'Justices Deefee, Chris! and David, assigned 17 January 2025. Justice Faisal recused himself. Justice David was unassigned and Justice maybfer assigned in his place.',
      'Registrar': 'yalta, later yoza',
      'Agents': 'nichensky for Turkmenistan; joe hashish for the Department of Political Affairs, the departmental representative being a sitting Justice',
      'Procedure': 'Written brief and oral submissions. Proceedings were paused while a representative of the Department of Political Affairs was found, the obvious candidate also sitting on the Court.',
      'Decisions': 'None delivered',
      'Themes': 'Sovereign equality; Article 2 and domestic jurisdiction; foreign policy as a subject of war terms; representation at the General Assembly and Security Council'
    },
    latest: 'Turkmenistan challenged terms it had accepted under an ultimatum issued by Afghanistan, relying on the sovereign equality of nations and on Article 2 of the Charter concerning domestic jurisdiction, and objecting to a term requiring a representative of the opposing side to sit and vote on its behalf, and to the terms of an apology. The Department answered that foreign policy — voting in the Organisation, alliances and treaties — has always been treated as within the reach of war terms because it falls outside a member State\'s domestic jurisdiction, citing Malaysia v. Sarawak, where voting alignment was imposed without the point being contested; that apology terms have been in use for years; and that acceptance of an ultimatum in bad faith entitles the coordinator to resume the war. The bench questioned whether a term requiring a surrogate representative, as distinct from directed voting, is compatible with the Charter, and suggested that if it is not, the Court should strike that part alone. No opinion was written. The proceedings were archived on 28 February 2025.',
    docs: [
      { title: 'Case Brief of the Republic of Turkmenistan', lang: 'EN', url: G + '1ncfMXwdY7UDdlgPyE4RsiQAE1oSUtOJLFgtVfWdJMUM/edit' }
    ]
  },

  'afghanistan-v-taiwan': {
    title: 'Islamic Republic of Afghanistan v. Taiwanese Republic',
    subtitle: 'A deployment map placed on the territory of another member State',
    status: 'Withdrawn',
    record: {
      'Instituted': '22 April 2025',
      'Bench': 'The entire Court, under President Donnchadh Ó Laoghaire',
      'Registrar': 'yoza',
      'Agents': 'Dr. Timur Karimov on the brief for the applicant; the respondent appeared for itself',
      'Procedure': 'The respondent\'s first submission was a challenge to the party naming: the brief named GATO as the body holding the deployment map, Taiwan was not mentioned in it, and Taiwan had approved no deployment to Chora. The applicant answered that the same person led both and that the posting was Taiwan\'s act.',
      'Decisions': 'Resolved by agreement, 23 April 2025',
      'Themes': 'Attribution of the conduct of an organisation to a member State; territorial integrity; deployments on another State\'s territory'
    },
    latest: 'The applicant complained of a deployment place set in Afghan territory and asked that it not be made. The respondent disputed being the proper party, having neither devised nor built the place, and relied on earlier deployments by other organisations on member States\' territory to which no objection had been taken. The matter was settled in the channel the following day: the respondent removed the disputed section and agreed to rename it, and the applicant withdrew. The proceedings were archived on 23 April 2025 without a ruling.',
    docs: [
      { title: 'Case Brief of the Islamic Republic of Afghanistan', lang: 'EN', url: G + '1jx6rpe7hNY2rINkVPzJ0yoFYlVQMe1pGs9NNs7X6rys/edit' }
    ]
  },

  'dpa-inquiry': {
    title: 'Inquiry on the Rules of War — Combined Arms Capabilities',
    subtitle: 'Construction and modernisation of the Rules of War after the GATO–Zanzibar conflict',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '3 May 2025',
      'Petitioner': 'TomMolyneux, Coordinator, Department of Political Affairs',
      'Bench': 'The entire Court. Opinion authored by Justice clock and signed with the Registrar.',
      'Registrar': 'thor',
      'Procedure': 'The petitioner presented the inquiry and answered questions from the bench. The inquiry was amended in the course of the proceedings. Delivery was delayed by the authoring Justice\'s examinations and was given on 8 June 2025.',
      'Decisions': 'Advisory Opinion, 8 June 2025',
      'Themes': 'Combined arms capabilities; Article 1(1) of the Rules of War; standardisation and modernisation of the Rules'
    },
    latest: 'The Department put the Court a question on combined arms capabilities under the Rules of War, arising from the GATO–Zanzibar conflict. The bench accepted in the course of argument that Article 1(1) is unclear as drafted and said so in the opinion, which not only answers the question put but closes with a recommendation towards the standardisation and modernisation of parts of the Rules of War. The opinion was delivered on 8 June 2025 and the proceedings were archived on 14 June 2025.',
    docs: [
      { title: 'Inquiry on the Rules of War — Combined Arms Capabilities', lang: 'EN', url: G + '1HYan-vGxybLovJvX4xHrkGDC4_01MhLiVDK3sJua5J4/edit' },
      { title: 'Advisory Opinion of 8 June 2025 on the Rules of War', lang: 'EN', url: G + '1DGtwLBIjlj-D0sMSBL2gX3sSqtbbDDPDRLdaRyRkO1A/edit' }
    ]
  },

  'faisalalkhalifa-v-united-nations-secretariat': {
    title: 'Faisal Al Khalifa v. United Nations Secretariat',
    subtitle: 'Removal of a Senior Coordinator and provisional measures',
    status: 'Closed',
    record: {
      'Instituted': '30 August 2025, accepted 1 September 2025',
      'Bench': 'Justices Crosshair, clock and cormac, assigned 1 September 2025',
      'Registrar': 'thor',
      'Agents': 'The appellant appeared for himself; the Secretariat was represented by counsel who later withdrew from the case',
      'Procedure': 'Notice of appeal with exhibits, several of them lodged under seal, and applications in the course of the proceedings for provisional measures and for preservation and production of the removal audit entry. The appellant asked that the bench deliberate in a channel neither party could read, both parties holding roles with access to chamber channels.',
      'Decisions': 'Dismissed, 12 September 2025',
      'Themes': 'Authority over departmental staffing; provisional measures under Article 29; non-retaliation; neutrality of the Secretary-General and the staff; jurisdiction over an internal dismissal'
    },
    latest: 'The appellant, a Senior Coordinator of the Department of Political Affairs, said his role had been removed on 28 August 2025 by someone other than the competent departmental authority, who contemporaneously confirmed that she had not authorised it, and asked the Court to restore the status quo pending judgment, to order non-retaliation, and to compel production of the audit entry and of the instrument said to authorise the removal. During the proceedings he was removed from the Department entirely and lodged further exhibits. The Secretariat contested the Court\'s reach over an internal staffing matter and stated that it would not comply with any advisory opinion until the Court had evaluated whether the case had legal merit; the bench observed in reply that a dispute over an internal dismissal within a department does not of itself engage international security, and that no precedent was known for a case of this kind, the archives recording proceedings between States and organs and older appeals and complaints. After deliberation the bench dismissed the matter on 12 September 2025 without a ruling on the merits. The appellant accepted the dismissal as final and did not refile. The proceedings were archived on 14 September 2025.',
    docs: [
      { title: 'Notice of Appeal of Faisal Al Khalifa', lang: 'EN', url: G + '1T3Vm9CcfY7aKAPWweN204-ROdXZ33zdJQnuOQfVXsF4/edit' }
    ]
  },

  'duchybrittany-v-unsc': {
    title: 'Duchy of Brittany v. United Nations Security Council',
    subtitle: 'Petition withdrawn before opening statements',
    status: 'Withdrawn',
    record: {
      'Instituted': '30 September 2025, on a brief of 27 September 2025',
      'Bench': 'The entire Court, assigned 4 October 2025. Justice David recused himself on account of a personal history with counsel for the petitioner.',
      'Registrar': 'thor',
      'Agents': 'RobertSevigne appearing pro se for the petitioner; B_arontek for the Security Council, with rusty v8 as co-counsel',
      'Procedure': 'The petitioner gave notice of a motion for default judgment should the respondent not appear within a week, and was directed to bring it once the bench was assigned. Opening statements were ordered on 6 October 2025, the petitioner to go first.',
      'Decisions': 'Withdrawn, 6 October 2025',
      'Themes': 'Charter violations alleged against the Security Council; default judgment; dismissal without prejudice'
    },
    latest: 'The petitioner withdrew the petition on 6 October 2025, hours after opening statements were ordered, and sought dismissal without prejudice. The Court treated the dismissal as a matter for the Registry rather than the bench, and the channel remained open while the parties pressed for it to be closed. The proceedings were archived on 18 October 2025 with no statement on the merits.',
    docs: [
      { title: 'Case Brief of the Duchy of Brittany', lang: 'EN', url: G + '1rik6TK_WHHr_53Tvef5sN7mmYZEaUpJm-KZ6W1QZs88/edit' }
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
console.log(`${n} cases written up from 2022, 2024 and 2025; ${written} of ${cases.length} cases now carry a written record.`);
