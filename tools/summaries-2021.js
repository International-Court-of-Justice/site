// Writes the 2021 case summaries, drafted from the case channels.
// Usage: node summaries-2021.js data/cases.json
//
// Most of the 2021 List is appellate work: appeals against bans, heard by the
// International Criminal Court before the appellate jurisdiction passed to this
// Court. The records state the ground of appeal and the disposition. They do
// not reproduce the allegations made against third parties, the personal
// details parties put in evidence, or anything said in chambers.

const fs = require('fs');
const target = process.argv[2] || 'data/cases.json';
const cases = JSON.parse(fs.readFileSync(target, 'utf8'));
const D = 'https://drive.google.com/file/d/';
const G = 'https://docs.google.com/document/d/';

const S = {
  'platinumtear-appeal': {
    title: 'In re PlatinumTear',
    subtitle: 'Appeal against a ban for leaking the assets of another nation',
    status: 'Decided',
    record: {
      'Instituted': '2 January 2021',
      'Bench': 'Judges AdamAlFayeed presiding, DistractArcko and mattullah',
      'Procedure': 'The appellant stated his case in the channel and produced a statement from the developer of the assets in question. The Prosecutor’s Office was asked whether it wished to contest the appeal.',
      'Decisions': 'Appeal allowed, 3 January 2021',
      'Themes': 'Asset leaking; falsified reports; weight of a statement from the complaining party'
    },
    latest: 'The appellant said he had been banned for leaking another nation’s maps on a report he contended was made to his detriment by a rival, and produced a statement from that nation’s own developer that no maps had been taken from it. The Court allowed the appeal unanimously, finding the claims against the appellant to be false and that he had not committed the conduct alleged.',
    docs: [{ title: 'Notice of Appeal of PlatinumTear', lang: 'EN', url: G + '1uewdLYF5StTmIzMrzKw2ylIuu-agkweFgeUaQAbwGDc/edit' }]
  },

  'mercurytear-appeal': {
    title: 'In re MercuryTear',
    subtitle: 'Appeal against a ban journalized in December 2020',
    status: 'Closed',
    record: {
      'Instituted': '8 January 2021, leave to appeal granted by a vote of 6–0–0',
      'Bench': 'Three Judges assigned by Chairman RUSS MILLIONS, including Judge Sammy G',
      'Procedure': 'The appellant stated his case and the matter was argued at length in the channel over several weeks.',
      'Decisions': 'None recorded in the channel',
      'Themes': 'Appeals against bans; attribution of accounts'
    },
    latest: 'Leave to appeal was granted unanimously and the matter was argued over several weeks, the longest of the January 2021 appeals. No disposition was entered in the channel and the record closes without one.',
    docs: [{ title: 'Notice of Appeal of MercuryTear', lang: 'EN', url: G + '1PLp2oPHjkKq-8KvezFj7N1ONV_cQ3HYr4533LbIGXq0/edit' }]
  },

  'appeal-of-badtear': {
    title: 'In re BadTear',
    subtitle: 'Appeal against a ban imposed on the footing that the appellant was another member’s account',
    status: 'Decided',
    record: {
      'Instituted': '8 January 2021, leave to appeal granted by a vote of 4–0–0',
      'Bench': 'Judges AdamAlFayeed presiding, B_arontek and bozmatt',
      'Procedure': 'The Prosecutor’s Office declined to contest the appeal. The appellant was given twenty-four hours to state his case and produced evidence to distinguish himself from the member whose account he was said to be.',
      'Decisions': 'Appeal allowed, 19 January 2021',
      'Themes': 'Attribution of accounts; standard of proof for an alternate-account ban'
    },
    latest: 'The appellant had been banned as an alternate account of another member. He produced evidence that the two were different people. The Court allowed the appeal unanimously, finding the claims against him false and the evidence that he was not that member to be made out.',
    docs: [{ title: 'Notice of Appeal of BadTear', lang: 'EN', url: G + '1qd_DVHcEsVZAiehkxa4kASSOlNdj9bYTUExUjReXaWY/edit' }]
  },

  'inq-01-11-21': {
    title: 'Inquiry on the Repealing Clause of the Press Access Resolution 2.0',
    subtitle: 'Whether a repeal must name the resolution it repeals',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '11 January 2021',
      'Petitioner': 'The Group Administration',
      'Bench': 'Justices generalvicenteg, art and FerrariLegends assigned. Three Justices sat; a fourth who commented was not assigned to the inquiry.',
      'Procedure': 'The petitioner contended that Item 4 of the Resolution failed to define what it repealed and had been used to induce the member States to repeal something they were not fully aware of. The Court was shown an earlier bill said to follow the correct practice.',
      'Decisions': 'Opinion, January 2021, unanimous and without dissent',
      'Themes': 'Ambiguity in a repealing clause; drafting practice for repeals; validity of legislation'
    },
    latest: 'The Court held unanimously that the repealing clause at Item 4 of the Press Access Resolution 2.0, as adopted by the General Assembly and the Security Council, is null by reason of its ambiguity as to the legislation repealed. It further held that for a repeal clause to take effect the resolution to be repealed must be named in full, and a Justice added that the same should apply to any article not clearly defined anywhere in the instrument. The Secretariat was authorised to announce the clause as invalidated.',
    docs: [
      { title: 'Press Access Resolution 2.0', lang: 'EN', url: G + '1jvz77zIpkxZpm5KaiXzgDcL3OpUJeQpGa8fdn5A5Uso/edit' },
      { title: 'Earlier resolution cited as following the correct repealing practice', lang: 'EN', url: G + '1VrfUA-YbYyEtXeSzvD5xsVg1d52zu4R64ETg6aTksaw/edit' }
    ]
  },

  'arto-appeal': {
    title: 'Arto_RBLX v. United Nations',
    subtitle: 'Appeal against a ban under the Anti Cyber Malice Act',
    status: 'Decided',
    record: {
      'Instituted': '18 January 2021, leave to appeal granted by a vote of 3–1–0',
      'Bench': 'Judges Sammy G, B_arontek and the presiding Judge assigned by Chairman RUSS MILLIONS',
      'Procedure': 'The Prosecutor’s Office did not contest the appeal. The appellant relied on his written document and, at the Court’s invitation, set out the sequence of events orally. The Court had deliberated before the verdict was given.',
      'Decisions': 'Appeal allowed, 19 January 2021',
      'Themes': 'Anti Cyber Malice Act; consent to the sharing of an image; accident and misunderstanding as answers to a charge'
    },
    latest: 'The appellant had been banned on 16 December 2020 for disclosing personal information. He answered that he had permission for the one disclosure and that the other had been an accident. The Court found that both the permission and the misunderstanding were made out, which displaced the finding of a breach of the Anti Cyber Malice Act, and, the appeal being uncontested and the evidence strong, concluded that the ban was not justified and allowed the appeal.',
    docs: [{ title: 'Notice of Appeal of Arto_RBLX', lang: 'EN', url: G + '141qY2RoMI873mZL-6oT7UA40xmkJMkoe3rNNJBqmk8A/edit' }]
  },

  'pacificanity-complaint': {
    title: 'The Prosecutor v. Pacificanity',
    subtitle: 'Complaint under the Anti Cyber Malice Act',
    status: 'Decided',
    record: {
      'Instituted': '29 January 2021, leave to hear the complaint granted by a vote of 5–0–0',
      'Bench': 'Three Judges assigned by Chairman RUSS MILLIONS, including the former Justice bozmatt',
      'Procedure': 'Written complaint and argument between the complainant and the defendant in the channel, with questions from the bench. The Court held that there is no expiry on evidence.',
      'Decisions': 'Judgment for the defendant by a vote of 2–1, 2 February 2021. Ruling later declared void — see 2021/8.',
      'Themes': 'Anti Cyber Malice Act; sufficiency of evidence of ownership; ex parte influence'
    },
    latest: 'The Court ruled in favour of the defendant by two votes to one, finding her not guilty of any of the charges brought, and observed that the complainant could take the matter up with the Group Administration if he had not already. The ruling did not stand: on 13 February 2021, on a request to declare the trial a mistrial, the Court declared it void on the ground that the Secretariat had sought to influence the deciding vote. See 2021/8.',
    docs: [{ title: 'Complaint against the defendant', lang: 'EN', url: G + '1CVXuIFnUn8g5GjXmG8TkyfcKi08EmOA1JodhVzTuHd8/edit' }]
  },

  'qalestine-appeal': {
    title: 'In re qalestine',
    subtitle: 'Appeal against a ban for a threat to disclose personal information',
    status: 'Decided',
    record: {
      'Instituted': '2 February 2021, leave to appeal granted unanimously',
      'Bench': 'Judges AdamAlFayeed presiding, B_arontek and LeonardoChamberIain',
      'Procedure': 'Argument in the channel. The Court examined when the conduct complained of had been reported relative to when it occurred.',
      'Decisions': 'Appeal allowed, February 2021',
      'Themes': 'Threats to disclose personal information; delay in reporting as going to the weight of a complaint'
    },
    latest: 'The appellant had been banned on 30 January 2021 for threatening to disclose another member’s personal information. The Court allowed the appeal unanimously, finding the claims against him false and the remark relied on to have been made in jest — a conclusion it drew in part from the fact that the matter was not reported when it occurred but only once the parties had fallen out.',
    docs: [{ title: 'Notice of Appeal of qalestine', lang: 'EN', url: G + '1BUyyz2O3-Q5eNYcUbC9RcDgASjatfT8pr7J5RkWy7w4/edit' }]
  },

  'pacificanity-mistrial': {
    title: 'In re Pacificanity (Mistrial)',
    subtitle: 'Ex parte influence by the Secretary-General on a sitting bench',
    status: 'Decided',
    record: {
      'Instituted': '10 February 2021, request to declare a mistrial heard unanimously',
      'Bench': 'Judges RUSS MILLIONS, Bradyz and one further Judge; Justice generalvicenteg delivered the ruling',
      'Procedure': 'The applicant relied on evidence that the Secretary-General had intervened in the Judges’ chamber while the case was under consideration, stating his own views on the case and on how the vote should go. The Prosecutor’s Office produced the evidence of that intervention. The Court was reminded that a finding of mistrial does not permit a retrial on the same charges.',
      'Decisions': 'The ruling of 2 February 2021 declared void, 13 February 2021',
      'Themes': 'Independence of the bench; ex parte communication by the Secretariat; double jeopardy; adequacy of reasons'
    },
    latest: 'The Court found that the evidence confirmed an attempt by the Secretariat to influence the vote, and in particular the vote of the former Justice said to have been decisive in the two-to-one ruling. It further noted the want of engagement by the Court in the original proceedings, which had consisted of argument between the parties with no reasons given for the ruling. On those grounds the Court declared the ruling void. The proceedings establish that the Secretary-General is to have no say in the Court’s proceedings, and that a mistrial does not open the charges to be tried again.',
    docs: [{ title: 'Request to declare the trial a mistrial', lang: 'EN', url: G + '1rRw8zcdknnc-zMV_plPfR9lCPqP59zFfeHh3D2Z2LF4/edit' }]
  },

  'wlzway-appeal': {
    title: 'In re Wlzway',
    subtitle: 'Appeal against a ban',
    status: 'Decided',
    record: {
      'Instituted': '21 March 2021, on a ticket to the Registry',
      'Bench': 'His Honour LucisNoctircus presiding, His Honour s_rck and His Honour B_arontek',
      'Procedure': 'The appellant completed the Court’s appeal form and stated his case. The bench put its questions and the matter went to a vote once each Judge had finished.',
      'Decisions': 'Opinion, 6 April 2021 — ban overturned',
      'Themes': 'Appeals against bans; sufficiency of the material relied on'
    },
    latest: 'The Court delivered a written opinion on 6 April 2021 overturning the ban, and confirmed to the appellant in the channel that the ban was overturned.',
    docs: [{ title: 'Opinion of 6 April 2021 in re Wlzway', lang: 'EN', url: G + '1UWtJZn1kzzqWV_5ScVGL5dLvA_sYTHecQ5iMs5BPNhQ/edit' }]
  },

  'clarkgabbard-appeal': {
    title: 'In re ClarkGabbard',
    subtitle: 'Appeal against a ban for asset theft, heard on the question of rehabilitation',
    status: 'Decided',
    record: {
      'Instituted': '29 March 2021, on a ticket to the Registry',
      'Procedure': 'The longest appellate hearing of the year. The appellant answered extensive questions from the bench, both on the conduct that led to the ban and on what she considered the obligations of a member of the community, and relied on the time that had passed and on her conduct since. The prosecution relied on the risk of repetition.',
      'Decisions': 'Ban upheld, with leave to appeal again after two months',
      'Themes': 'Asset theft; rehabilitation and the passage of time; risk of repetition; proportionality of a permanent ban'
    },
    latest: 'The Court ruled with the prosecution and kept the ban in place, granting leave to appeal again in two months. The appellant renewed the appeal later in the year under another account name; see 2021/29.',
    docs: [{ title: 'Notice of Appeal of ClarkGabbard', lang: 'EN', url: G + '185K5z5AVewhz232AyF7DWYSX9tC9mLN48vQ9f5fP-Hw/edit' }]
  },

  'inq-04-21-21': {
    title: 'Inquiry on the Definition of a Fictional Nation',
    subtitle: 'Whether a nation is fictional by reference to recognition or to existence',
    status: 'Closed', type: 'advisory',
    record: {
      'Instituted': '2 April 2021, on a ticket of 31 March 2021',
      'Petitioner': 'toros',
      'Bench': 'Members of the Court, opened by leave of the Court',
      'Procedure': 'The Vice-President opened the hearing by asking the Secretariat how it described the term. A member of the community was given leave by the Secretariat to address the Court on the point, and precedent was put before it.',
      'Decisions': 'None delivered',
      'Themes': 'Definition of a fictional nation; recognition in the real world against existence in the real world; reliance on precedent'
    },
    latest: 'The inquiry asked whether a fictional nation means one not recognised by the United Nations in the real world, one that does not exist in the real world at all, or something else again. The hearing ran for three weeks and the Court agreed it had concluded, but no written opinion followed and the ticket was closed on 22 April 2021.',
    docs: []
  },

  'el_salvadorian1-appeal': {
    title: 'El_Salvadorian1 v. United Nations',
    subtitle: 'Appeal against a ban',
    status: 'Decided',
    record: {
      'Instituted': '17 April 2021. The Court divided 2–2–0 on whether to hear the appeal; under its procedure a tie means the case is heard.',
      'Bench': 'Judges Bradyz, B_arontek and the presiding Judge',
      'Procedure': 'Argument in the channel over several weeks, with evidence and questions from the bench.',
      'Decisions': 'Ban upheld',
      'Themes': 'Appeals against bans; a tied vote on leave; sufficiency of the appellant’s case'
    },
    latest: 'The Court decided in favour of the United Nations and upheld the ban. The case is also a record of the Court’s practice on leave: the bench divided evenly on whether to hear the appeal, and under its procedure the tie resolved in favour of hearing it.',
    docs: [{ title: 'Notice of Appeal of El_Salvadorian1', lang: 'EN', url: G + '1hNaAGDKogAID3CEhKAerVeg_GHnpjYSRoVL9dz8yIbo/edit' }]
  },

  'ahmetbaymaz-appeal': {
    title: 'In re AhmetBaymaz',
    subtitle: 'Appeal concerning stolen assets held by a group taken over by the appellant',
    status: 'Decided',
    record: {
      'Instituted': '19 April 2021',
      'Bench': 'Judges Manasseh, Routledge and Bradyz; the bench was reconstituted during the proceedings',
      'Procedure': 'The appellant stated his case and was examined on the steps he had taken before accepting the position, the Court putting to him that he had been insufficiently careful and had taken on a role for which he was not equipped. Both Judges confirmed they had no further questions before the opinion issued.',
      'Decisions': 'Opinion, 4 May 2021',
      'Themes': 'Responsibility of an incoming group owner for assets already held; neglect; whether new information is advanced on a renewed appeal'
    },
    latest: 'The appeal concerned a ban arising from stolen assets held by a group of which the appellant had taken charge, the case against him being neglect of that group’s history. The Court delivered its opinion on 4 May 2021. The channel records the Registry’s acknowledgement that the case channel had been created with the wrong permissions and was briefly visible to all.',
    docs: [{ title: 'Opinion of 4 May 2021 in re AhmetBaymaz', lang: 'EN', url: D + '1VtLmIc145ThXDuBbBbO0RS8RAdZzTQgA/view' }]
  },

  'parkerski-appeal': {
    title: 'In re parkerski',
    subtitle: 'Appeal dismissed in default for failure to answer a discovery request',
    status: 'Closed',
    record: {
      'Instituted': '21 April 2021',
      'Bench': 'Judges Manasseh, Santi and astraeus',
      'Procedure': 'The appellant stated his case but did not produce the evidence relied on. The Court allowed time to obtain it and warned that the ban would be upheld without it.',
      'Decisions': 'Dismissed in default, 18 May 2021, with leave to appeal again after two weeks',
      'Themes': 'Burden on an appellant to produce evidence; default; leave to re-appeal'
    },
    latest: 'The appellant did not answer the Court’s discovery request within a reasonable time. The presiding Judge declared him in default and dismissed the case, with leave to bring the appeal again after two weeks.',
    docs: [{ title: 'Notice of Appeal of parkerski', lang: 'EN', url: G + '1WPZ_ouEqFp6JSctYgGhiZxbRW2SaEz8EFxLiAQY-PNQ/edit' }]
  },

  'aristocrat-appeal': {
    title: 'In re a_ristocrat',
    subtitle: 'Appeal against a ban founded on several claims',
    status: 'Decided',
    record: {
      'Instituted': '9 May 2021',
      'Bench': 'Judges Routledge, KevinCowan and the presiding Judge',
      'Procedure': 'The Prosecutor’s Office did not contest the appeal. The appellant was examined over a fortnight, the bench confirming in turn that it had no further questions before the matter went to decision.',
      'Decisions': 'Opinion, 22 May 2021',
      'Themes': 'Appeals founded on several claims; uncontested appeals'
    },
    latest: 'The Court delivered its opinion on 22 May 2021. The appeal was not contested by the Prosecutor’s Office.',
    docs: [{ title: 'Opinion of 22 May 2021 in re a_ristocrat', lang: 'EN', url: D + '1AVoCRzpIUfBP7rZHhfRAa_baTcv3ayUU/view' }]
  },

  'jinnah-appeal': {
    title: 'In re MohammedAliJinnah786',
    subtitle: 'Appeal against a ban for direct-message advertising',
    status: 'Decided',
    record: {
      'Instituted': '23 May 2021',
      'Bench': 'His Honour iiNumbered_law presiding, Her Honour IceinaFrost and His Honour arcillainigo; Judges elijah and astraeus were first assigned',
      'Procedure': 'The appellant said he had been banned on the spot, without being asked for an explanation, for messaging a nation then in another organisation. Each Judge reached a view before the bench conferred.',
      'Decisions': 'Opinion, 2 June 2021; case closed 6 June 2021',
      'Themes': 'Direct-message advertising; opportunity to be heard before a ban'
    },
    latest: 'The Court delivered a written opinion on 2 June 2021 and the appellant was given an invitation to the server, the appeal having succeeded. The Registry closed the case on 6 June 2021.',
    docs: [
      { title: 'Notice of Appeal of MohammedAliJinnah786', lang: 'EN', url: G + '1PPuhCGVlEGzkP08j0UTvYQ-wvSwenXoRSMeyny7PLH8/edit' },
      { title: 'Opinion of 2 June 2021 in re Jinnah', lang: 'EN', url: G + '1uxmiVD17sNPscF5F4r2X0SbBeh6QdqJILZPM7kwF1lU/edit' }
    ]
  },

  'lebanon-v-un': {
    title: 'Lebanon v. United Nations',
    subtitle: 'Petition against the United Nations and the President of the General Assembly',
    status: 'Withdrawn',
    record: {
      'Instituted': '15 June 2021, on a brief of 11 June 2021',
      'Bench': 'President Gshock and Vice-President generalvicenteg; no Justice was ever assigned to preside',
      'Registrar': 'lewis',
      'Agents': 'Krystool on the brief for Lebanon, McMary appearing; counsel added for the respondent',
      'Procedure': 'Counsel were admitted and the parties stated their readiness. The Department of Legal Affairs placed the proceedings on a temporary pause on the day of institution, citing more pressing matters before the Court. The petitioner confirmed on 24 June that he wished to continue and declared himself ready at the Justices’ convenience. No sitting followed.',
      'Decisions': 'Dismissed without prejudice, 3 August 2021',
      'Themes': 'Delay; availability of the bench; dismissal without prejudice'
    },
    latest: 'The petition was never heard. Having waited some seven weeks while the Court was unable to convene — the record notes much of the bench on leave of absence — the petitioner moved to dismiss without prejudice, and the Vice-President accepted the motion on 3 August 2021.',
    docs: [{ title: 'Petition for Lebanon', lang: 'EN', url: G + '1IML-LKUkZ3nxM4uJBkKqm38kUgqaCt-2toOwAEqLRPo/edit' }]
  },

  'inq-15-06-21': {
    title: 'Inquiry on a Bar on Votes of No Confidence',
    subtitle: 'Legality of a fourteen-day bar imposed by the Group Administration',
    status: 'Closed', type: 'advisory',
    record: {
      'Instituted': '16 June 2021',
      'Petitioner': 'The Group Administration',
      'Bench': 'The full Court, so directed by President Gshock on 16 June 2021',
      'Registrar': 'lewis',
      'Procedure': 'The petitioner put its reasoning to the Court, which then examined how soon after an election a vote of no confidence had been moved, and whether a change of position within days of an election is a proper ground for one. The bench divided on the relevance of that question.',
      'Decisions': 'None delivered',
      'Themes': 'Votes of no confidence; power of the Group Administration to bar a procedure for a period; relevance of the timing of a motion'
    },
    latest: 'The Court was asked whether the Group Administration could lawfully bar votes of no confidence for fourteen days. Argument turned on how quickly a vote had followed an election — within nine days on one account, the same day or hour on another — and on whether members may change their position on events occurring after an election. The hearing ran to 1 July 2021 and no opinion was delivered.',
    docs: []
  },

  'lfeelinqs-v-espuran': {
    title: 'Lfeelinqs v. Espuran',
    subtitle: 'Proceedings of 2021',
    status: 'Closed',
    record: {
      'Procedure': 'Argued at length in the case channel; among the longest records of the year.',
      'Decisions': 'None recorded in the channel',
      'Themes': 'Dispute between members'
    },
    latest: 'The matter was argued at length and the channel closes without a disposition entered on the record. The Registry has not prepared a fuller account of these proceedings.',
    docs: []
  },

  'altaiturkic-appeal': {
    title: 'In re AltaiTurkic',
    subtitle: 'Appeal against a ban for circulating a link',
    status: 'Decided',
    record: {
      'Instituted': '25 July 2021',
      'Bench': 'Presiding Judge KevinCowan, with Judges IceinaFrost and Arcillainigo; Judges Routledge and astraeus examined the appellant',
      'Procedure': 'The appellant was examined on his connection with the person concerned, on whether he knew him outside the community, and on what he knew of the contents of the material he had circulated before he circulated it.',
      'Decisions': 'Appeal allowed, 9 August 2021',
      'Themes': 'Circulation of material about another member; knowledge of contents; falsified claims'
    },
    latest: 'The Court voted unanimously in the appellant’s favour, finding the claims against him to be falsified.',
    docs: [{ title: 'Notice of Appeal of AltaiTurkic', lang: 'EN', url: G + '1xIbSUMvCnqlJw7Zngr-WZ3kJH8qSMOTbxmMhcoJMM-M/edit' }]
  },

  'desiredastaroth-appeal': {
    title: 'In re DesiredAstaroth',
    subtitle: 'Appeal against a ban imposed by motion rather than by decision',
    status: 'Closed',
    record: {
      'Instituted': '30 July 2021',
      'Bench': 'Judges Yalta, benny and the Chairman of the Court',
      'Procedure': 'The appellant said he had been banned by a motion listing communities and persons to be excluded, that earlier attempts to appeal had never reached a hearing because he had been told a ban by motion could not be lifted, and that he had been unable to obtain an explanation from the author of the document. A Judge moved that the case be dismissed if the appellant did not engage within twenty-six hours.',
      'Decisions': 'Appeal denied; archived 5 September 2021',
      'Themes': 'Bans imposed by motion; access to an appeal; want of prosecution'
    },
    latest: 'The appeal was denied and the proceedings archived on 5 September 2021. The record is of some interest for the practice it describes, under which a ban imposed by motion was treated as beyond appeal.',
    docs: [{ title: 'Notice of Appeal of DesiredAstaroth', lang: 'EN', url: G + '1y5SwVQ1gWMaqwEhrRJF7VYO5S8USnkjLMh8q-AuLtwg/edit' }]
  },

  'soviet_commander-appeal': {
    title: 'In re Soviet_commander',
    subtitle: 'Appeal against a permanent ban for raiding',
    status: 'Decided',
    record: {
      'Instituted': '2 September 2021',
      'Bench': 'Justices 铝, David and the Chairman of the Court',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'Argument and examination in the channel.',
      'Decisions': 'Overturn refused, 5 September 2021, unanimous',
      'Themes': 'Raiding; sufficiency of evidence on an application to overturn'
    },
    latest: 'The Court unanimously declined to overturn the ban on the ground of insufficient evidence, the presiding Judge putting the refusal into effect immediately and dismissing the case. A written opinion was issued with the decision. The proceedings were archived on 5 September 2021.',
    docs: [{ title: 'Notice of Appeal of Soviet_commander', lang: 'EN', url: G + '1zNxmbnkftP6st2bA1x6OaZumUmiegUdKtCuXPZMfqu0/edit' }]
  },

  'sovereignty-during-war-inquiry': {
    title: 'Inquiry on Sovereignty During War',
    subtitle: 'War terms imposed by the United Kingdom on the Republic of Sarawak',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '4 September 2021',
      'Bench': 'Justices assigned by President Gshock on 4 September 2021, Vice-President generalvicenteg and Justice B_arontek among them; the opinion was given by the Vice-President',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'The parties were added to the proceedings at the petitioner’s request. The Court distinguished a Justice’s personal view from the binding opinion when asked, and examined why the United Kingdom had altered its terms — the answer being that it sought a referendum which would indirectly determine whether Sarawak kept its membership or was annexed outright.',
      'Decisions': 'Advisory Opinion, 8 September 2021',
      'Themes': 'Article 2(4) of the Charter; sovereignty and independence; forced referendums; cession of territory under war terms; imposed governing councils'
    },
    latest: 'The Court held that compelling a country by war to hold a referendum violates the sovereignty and independence protected by Article 2(4) of the Charter; that the transfer of more than seventy-five per cent of Sarawak’s territory by a referendum to be forced on it should it lose is illegal and undermines the rules; and that the installation of a governing council to oversee such a referendum, likewise imposed through war, is a further violation of Article 2(4). The full advisory opinion was published on 8 September 2021 and the proceedings were archived on 9 September 2021.',
    docs: [
      { title: 'Advisory Opinion of 8 September 2021 on War Terms Nos. 1, 2 and 3', lang: 'EN', url: G + '18W1b3MJiXM2-1YvA02Akaa_dmFbyJ_-ZloqOCl6IpzQ/edit' },
      { title: 'Document filed in the proceedings', lang: 'EN', url: D + '1vXtn6mV092Afq_nXvQSKqlO2GIT2PT6F/view' }
    ]
  },

  'inq-02-09-2021': {
    title: 'Inquiry on the Security Council Veto',
    subtitle: 'Petition of Japan, withdrawn as already determined',
    status: 'Withdrawn', type: 'advisory',
    record: {
      'Instituted': '5 September 2021, on a brief of 3 September 2021',
      'Petitioner': 'Bright_Ideas1, for Japan',
      'Bench': 'President Gshock, judges to be assigned',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'The respondent submitted that the question had been settled by a change in the Security Council’s procedure on 22 February 2020 and already determined by this Court in 2020, and indicated it would file a brief if the petitioner pressed on. The President offered to rehear the question if that were necessary.',
      'Decisions': 'Withdrawn, 7 September 2021',
      'Themes': 'Res judicata; rehearing a question already decided; the veto'
    },
    latest: 'The petitioner at first insisted the matter was not settled, but on 7 September 2021 accepted that the inquiry was no longer necessary and retracted it. The proceedings were archived without a further opinion. The earlier determination relied on is recorded in the 2020 veto motion inquiry.',
    docs: [{ title: 'Petition of Japan', lang: 'EN', url: G + '1UnkQ4Yzvtm2YhNCp05q2OAQZSllb4uTixTIOkz2jYxw/edit' }]
  },

  'kochiquetzal-appeal': {
    title: 'In re Kochiquetzal',
    subtitle: 'Appeal denied for want of appearance',
    status: 'Closed',
    record: {
      'Instituted': '5 September 2021',
      'Bench': 'Justices SONDER, David and the Chairman of the Court; Judge benny was later assigned to preside',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'The appellant was invited to state his case and did not appear. The Court observed that it could not reach a proper verdict in the absence of the person concerned, and after two days the presiding Judge allowed a further six hours before the appeal would be marked invalid.',
      'Decisions': 'Appeal denied, 11 September 2021',
      'Themes': 'Appearance of the appellant; want of prosecution'
    },
    latest: 'The appellant did not appear to state his case within the time allowed and the appeal was denied on 11 September 2021.',
    docs: [{ title: 'Notice of Appeal of Kochiquetzal', lang: 'EN', url: G + '1G-hmI67FidnAGPMisbK4nhZgjXX8611ELL39UzzfX54/edit' }]
  },

  'leantornberg-appeal': {
    title: 'In re LeanTornberg',
    subtitle: 'Appeal against a ban arising from a private exchange with a public figure',
    status: 'Decided',
    record: {
      'Instituted': '20 September 2021',
      'Bench': 'Justices Yalta, SONDER and the Chairman of the Court',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'The appellant was examined on his background with the person concerned, on the course of the exchange, on who had imposed the ban and on the sequence of events leading to it, and was asked to render the exchange into English for the Court.',
      'Decisions': 'Ban overturned, 4 October 2021, unanimous',
      'Themes': 'Sufficiency of evidence for a ban; wrongful punishment'
    },
    latest: 'The Court unanimously overturned the ban on the grounds of insufficient evidence leading to the ban and of wrongful punishment overall. A full written opinion was issued with the decision and the presiding Judge directed that the overturn take effect immediately. The proceedings were archived on 4 October 2021.',
    docs: [{ title: 'Notice of Appeal of LeanTornberg', lang: 'EN', url: G + '1BNxTvE9CjkoHbJ3_ebd6cAK_rhmFTTHezIpbcwLGLIw/edit' }]
  },

  'welshroblox-appeal': {
    title: 'In re WelshRoblox',
    subtitle: 'Appeal against a ban for asset theft, the ban being non-appealable',
    status: 'Closed',
    record: {
      'Instituted': '23 September 2021',
      'Bench': 'Justices 铝, David and the Chairman of the Court',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'The appellant stated his case and asked what further evidence was wanted. The appeal had been admitted because the ban had not been logged as non-appealable; when that was established the Court could go no further.',
      'Decisions': 'Closed without decision; archived 6 October 2021',
      'Themes': 'Non-appealable bans; the effect of a ban not being logged; review of administrative decisions'
    },
    latest: 'The appeal was admitted only because the ban had not been recorded as non-appealable, a defect the appellant had himself been told of. Once it was established that the ban was of that character the Court closed the matter without deciding it, noting also conduct the appellant had omitted from his notice. The record carries the appellant’s submission that administrators ought not to be able to overrule the Court on appeals.',
    docs: [{ title: 'Notice of Appeal of WelshRoblox', lang: 'EN', url: G + '1iHcxsKX8OZ1BJ2gVJV_s6j_-REeZDWIjw06sKLJUvj0/edit' }]
  },

  'clarksteeringbridge-appeal': {
    title: 'In re ClarkSteeringbridge',
    subtitle: 'Renewed appeal; ban reduced by the Court and then reinstated by the Administration',
    status: 'Decided',
    record: {
      'Instituted': '13 October 2021',
      'Bench': 'Justices Yalta, SONDER and David',
      'Registrar': 'ThomasDWhite',
      'Procedure': 'The appellant relied on a statement from the Group Management Board of the nation whose assets were in issue, endorsing the appeal, and on the fifteen months since the conduct. The Court examined the history of her earlier appeals and the submission that they had been prejudiced by others discussing them in the Organisation’s general channels.',
      'Decisions': 'Ban reduced by the Court, 2 November 2021; reinstated as permanent and non-appealable the same day',
      'Themes': 'Proportionality of punishment; forgiveness by the injured party; finality of the Court’s decisions against administrative action'
    },
    latest: 'The Justices unanimously overturned the ban as disproportionate to the offence and reduced it to expire on 1 January 2022 at 00:00 UTC, the presiding Judge directing that the overturn take effect immediately. On the same day the ban was restated as permanent with no appeal, the case was unilaterally dismissed, and it was said that forgiveness by the injured party is not precedent in cyber crime cases. This is the clearest instance on the 2021 record of a decision of the Court being set aside administratively. The appellant is the same person as in 2021/10.',
    docs: [
      { title: 'Notice of Appeal of ClarkSteeringbridge', lang: 'EN', url: G + '1Sf1WPOCu53l1inKGr1PnyYhfV7bRMrp5kUfnA2BOujU/edit' },
      { title: 'Statement of the Group Management Board of Finland endorsing the appeal', lang: 'EN', url: G + '12a1V114uPBJ7olrjb2CJoDmfkb7iSuwwSm-S8UYMJq4/edit' },
      { title: 'Opinion of 2 November 2021 in re ClarkSteeringbridge', lang: 'EN', url: G + '1sJrQwta95giEHM-2_ml5w67jsLn2aQ0SyrrtRzZVDWE/edit' }
    ]
  },

  'r_egiments-appeal': {
    title: 'In re r_egiments',
    subtitle: 'Appeal dismissed, the ban being non-appealable',
    status: 'Closed',
    record: {
      'Instituted': 'Leave granted 10 November 2021; proceedings opened 29 November 2021',
      'Bench': 'Justice David',
      'Registrar': 'McMary',
      'Procedure': 'No Judges were assigned and no hearing took place. The Court dismissed the matter on the footing that the former Registrar had overlooked that the ban was not appealable.',
      'Decisions': 'Dismissed, 29 November 2021',
      'Themes': 'Non-appealable bans; the Court’s refusal to review an administrative finding; leave granted in error'
    },
    latest: 'The appeal had been granted leave in error and was dismissed without a hearing. The appellant contested the basis of the ban — that he was an alternate account of another member, said to rest on a similarity of former usernames — and said that the nation which had made the allegation had withdrawn it. The Court held that it was not in a position to judge that, a statement by the administration being a statement by the administration, and that a ban marked non-appealable admits of no appeal.',
    docs: [{ title: 'Notice of Appeal of r_egiments', lang: 'EN', url: G + '1eCLvNXUs2MIv-L955h8lMEWn2voMCBWN5VYp9VLrbLE/edit' }]
  },

  'france-v-undpa': {
    title: 'France v. United Nations Department of Political Affairs',
    subtitle: 'Proceedings of 2021',
    status: 'Closed',
    record: {
      'Procedure': 'The longest record of the year, running to several hundred messages of argument in the case channel.',
      'Decisions': 'None recorded in the channel',
      'Themes': 'Review of decisions of the Department of Political Affairs'
    },
    latest: 'The matter was argued at length against the Department of Political Affairs and the channel closes without a disposition entered on the record. The Registry has not prepared a fuller account of these proceedings.',
    docs: []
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
const written = cases.filter(c => c.record && c.record.Themes).length;
console.log(`${n} cases written up from 2021; ${written} of ${cases.length} cases now carry a written record.`);
