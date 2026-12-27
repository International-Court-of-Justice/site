// Bilingual chrome for the site.
//
// The Court's own voice — navigation, headings, procedure, labels — is
// translated. The records themselves (case titles, holdings, press release
// bodies) stay in the language they were issued in, which is what the Court
// does with its decisions: each is published in English and in French, and
// the English text is the authoritative one.

export const LANGS = { en: 'English', fr: 'Français' };

export const STRINGS = {
  'bar.contact':        { en: 'Contact', fr: 'Contact' },
  'bar.index':          { en: 'A–Z Site Index', fr: 'Index A–Z' },

  'mast.org':           { en: 'United Nations', fr: 'Nations Unies' },
  'mast.name':          { en: 'International Court of Justice', fr: 'Cour internationale de Justice' },
  'mast.alt':           { en: 'Cour internationale de Justice', fr: 'International Court of Justice' },
  'mast.search':        { en: 'Search', fr: 'Rechercher' },

  'nav.home':           { en: 'Home', fr: 'Accueil' },
  'nav.court':          { en: 'The Court', fr: 'La Cour' },
  'nav.cases':          { en: 'Cases', fr: 'Affaires' },
  'nav.calendar':       { en: 'Calendar', fr: 'Calendrier' },
  'cal.title':          { en: 'Court calendar', fr: 'Calendrier de la Cour' },
  'cal.full':           { en: 'Full calendar', fr: 'Calendrier complet' },
  'cal.intro':          { en: 'Public sittings, judgments and other dates of the Court. Times are shown in your own time zone. This calendar is also shown at the Peace Palace on Roblox.', fr: 'Audiences publiques, arrêts et autres dates de la Cour. Les heures sont indiquées dans votre fuseau horaire. Ce calendrier est également affiché au Palais de la Paix sur Roblox.' },
  'cal.upcoming':       { en: 'Upcoming', fr: 'À venir' },
  'cal.past':           { en: 'Past', fr: 'Passé' },
  'cal.none':           { en: 'No dates are fixed at present.', fr: 'Aucune date n’est fixée pour le moment.' },
  'cal.nonepast':       { en: 'No past dates.', fr: 'Aucune date passée.' },
  'cal.Hearing':        { en: 'Hearing', fr: 'Audience' },
  'cal.Judgment':       { en: 'Judgment', fr: 'Arrêt' },
  'cal.Opinion':        { en: 'Advisory opinion', fr: 'Avis consultatif' },
  'cal.Ceremony':       { en: 'Ceremony', fr: 'Cérémonie' },
  'cal.Court':          { en: 'Court', fr: 'Cour' },
  'cal.Postponed':      { en: 'Postponed', fr: 'Reportée' },
  'cal.Cancelled':      { en: 'Cancelled', fr: 'Annulée' },
  'search.calendar':    { en: 'Court calendar', fr: 'Calendrier de la Cour' },
  'nav.press':          { en: 'Press Releases', fr: 'Communiqués' },
  'nav.publications':   { en: 'Publications', fr: 'Publications' },
  'nav.statements':     { en: 'Statements', fr: 'Déclarations' },
  'nav.filing':         { en: 'Filing a Case', fr: 'Saisir la Cour' },
  'nav.search':         { en: 'Search results', fr: 'Résultats' },

  'home.h1':            { en: 'The principal judicial organ of the United Nations', fr: 'L’organe judiciaire principal des Nations Unies' },
  'home.lede':          { en: 'The Court settles, in accordance with international law, legal disputes submitted to it by Member States, and gives advisory opinions on legal questions referred to it by the organs of the Organisation. Decisions are rendered in English and in French, the English text being authoritative.', fr: 'La Cour règle, conformément au droit international, les différends juridiques que lui soumettent les États Membres et donne des avis consultatifs sur les questions juridiques que lui renvoient les organes de l’Organisation. Les décisions sont rendues en anglais et en français, le texte anglais faisant foi.' },
  'home.figures':       { en: 'The Court in figures', fr: 'La Cour en chiffres' },
  'fig.casesOnTheList':   { en: 'Cases on the General List', fr: 'Affaires au rôle général' },
  'fig.contentiousCases': { en: 'Contentious cases', fr: 'Affaires contentieuses' },
  'fig.advisoryProceedings': { en: 'Advisory proceedings', fr: 'Procédures consultatives' },
  'fig.documentsOnFile':  { en: 'Documents on file', fr: 'Documents au dossier' },
  'fig.yearsOfRecord':    { en: 'Years of record', fr: 'Années couvertes' },
  'fig.judgments':      { en: 'Judgments', fr: 'Arrêts' },
  'fig.advisoryOpinions': { en: 'Advisory opinions', fr: 'Avis consultatifs' },
  'fig.orders':         { en: 'Orders', fr: 'Ordonnances' },
  'fig.casesPending':     { en: 'Cases pending', fr: 'Affaires pendantes' },
  'fig.latestDecision':   { en: 'Latest decision', fr: 'Dernière décision' },
  'fig.writtenRecords':   { en: 'Written records', fr: 'Comptes rendus rédigés' },
  'fig.pressReleases':    { en: 'Press releases', fr: 'Communiqués de presse' },
  'fig.membersOfTheCourt': { en: 'Members of the Court', fr: 'Membres de la Cour' },
  'fig.yearbooksPublished': { en: 'Yearbooks published', fr: 'Annuaires publiés' },

  'quick.list':         { en: 'General List', fr: 'Rôle général' },
  'quick.listd':        { en: 'All pending and decided cases', fr: 'Affaires pendantes et tranchées' },
  'quick.press':        { en: 'Press Releases', fr: 'Communiqués de presse' },
  'quick.pressd':       { en: 'Communiqués from the Registry', fr: 'Communiqués du Greffe' },
  'quick.members':      { en: 'Members of the Court', fr: 'Membres de la Cour' },
  'quick.membersd':     { en: 'The current composition', fr: 'Composition actuelle' },
  'quick.file':         { en: 'Institute Proceedings', fr: 'Introduire une instance' },
  'quick.filed':        { en: 'How to file a petition', fr: 'Comment déposer une requête' },

  'fact.seat':          { en: 'Seat', fr: 'Siège' },
  'fact.est':           { en: 'Statute', fr: 'Statut' },
  'fact.langs':         { en: 'Languages', fr: 'Langues' },
  'strip.cases':        { en: 'cases on the General List', fr: 'affaires au rôle général' },
  'strip.years':        { en: 'years of record', fr: 'années couvertes' },
  'strip.docs':         { en: 'documents on file', fr: 'documents au dossier' },
  'strip.members':      { en: 'Members of the Court', fr: 'membres de la Cour' },
  'strip.pending':      { en: 'proceedings closed without decision', fr: 'instances closes sans décision' },
  'strip.latest':       { en: 'most recent decision', fr: 'décision la plus récente' },
  'home.recentcases':   { en: 'Cases before the Court', fr: 'Affaires devant la Cour' },
  'home.alllist':       { en: 'The complete General List', fr: 'Le rôle général complet' },
  'home.composition':   { en: 'Composition', fr: 'Composition' },
  'col.no':             { en: 'No.', fr: 'N°' },
  'col.case':           { en: 'Case', fr: 'Affaire' },
  'col.type':           { en: 'Type', fr: 'Type' },
  'col.instituted':     { en: 'Instituted', fr: 'Introduite' },
  'col.status':         { en: 'Status', fr: 'État' },
  'col.document':       { en: 'Document', fr: 'Document' },
  'col.lang':           { en: 'Lang.', fr: 'Langue' },
  'cases.byyear':       { en: 'By year', fr: 'Par année' },
  'press.byyear':       { en: 'Releases by year', fr: 'Communiqués par année' },
  'pub.decisions':      { en: 'Published decisions', fr: 'Décisions publiées' },
  'type.contentious':   { en: 'Contentious', fr: 'Contentieuse' },
  'type.advisory':      { en: 'Advisory', fr: 'Consultative' },
  'type.closed':        { en: 'Closed', fr: 'Classée' },
  'home.allpress':      { en: 'All press releases', fr: 'Tous les communiqués' },
  'home.quick':         { en: 'Quick links', fr: 'Accès rapide' },
  'press.back':         { en: 'Back to press releases', fr: 'Retour aux communiqués' },
  'press.related':      { en: 'Related case', fr: 'Affaire liée' },
  'press.latest':       { en: 'Latest', fr: 'Dernier' },
  'home.latest':        { en: 'Latest developments', fr: 'Derniers développements' },
  'home.decisions':     { en: 'Decisions of the Court', fr: 'Décisions de la Cour' },

  'court.title':        { en: 'The Court', fr: 'La Cour' },
  'court.lead':         { en: 'The Court is composed of Justices appointed by the General Assembly and the Security Council. Every Justice makes the solemn declaration prescribed by Article 20 of the Statute before entering upon the duties of office.', fr: 'La Cour est composée de juges nommés par l’Assemblée générale et le Conseil de sécurité. Chaque juge prononce la déclaration solennelle prévue à l’article 20 du Statut avant d’entrer en fonction.' },
  'court.officers':     { en: 'Presidency and principal officers', fr: 'Présidence et principaux responsables' },
  'court.office':       { en: 'Office', fr: 'Fonction' },
  'court.state':        { en: 'State', fr: 'État' },
  'court.present':      { en: 'Present bench', fr: 'Composition actuelle' },
  'court.former':       { en: 'Former Members', fr: 'Anciens membres' },
  'court.bios':         { en: 'Biographies', fr: 'Notices biographiques' },
  'court.term':         { en: 'Term', fr: 'Mandat' },
  'court.notes':        { en: 'Notes', fr: 'Observations' },
  'court.holder':       { en: 'Holder', fr: 'Titulaire' },
  'court.note':         { en: 'Note', fr: 'Observation' },
  'court.members':      { en: 'Members of the Court', fr: 'Membres de la Cour' },
  'court.member':       { en: 'Member', fr: 'Membre' },
  'court.declaration':  { en: 'Solemn declaration', fr: 'Déclaration solennelle' },
  'court.photos':       { en: 'Photographs to be supplied by the Registry.', fr: 'Photographies à fournir par le Greffe.' },
  'court.changes':      { en: 'Changes in composition', fr: 'Modifications dans la composition' },
  'court.changes1':     { en: 'The Bench was substantially renewed between 2024 and 2025. Following an open call issued by the Department of Legal Affairs in January 2024, five appointments were approved in February 2024, the largest single intake in the Court’s recent history, followed by three further appointments in June, July and December of that year and five more between March and May 2025.', fr: 'La composition de la Cour a été largement renouvelée entre 2024 et 2025. À la suite d’un appel à candidatures lancé par le Département des affaires juridiques en janvier 2024, cinq nominations ont été approuvées en février 2024, le plus important contingent de l’histoire récente de la Cour, suivies de trois autres en juin, juillet et décembre de la même année et de cinq autres entre mars et mai 2025.' },
  'court.changes2':     { en: 'Two vacancies existed at the opening of 2024, following the resignations of Justice AlanHalvorsen on 4 January and Justice Karl on 10 January; both were filled in February. Justice FighterAce resigned in November 2024 and Justice ThomasHoraceShaw in December 2024. Justice Alan was reappointed in March 2025 and resigned again on 28 September 2025. Justice clock resigned on 5 February 2026. On 29 November 2026 the President of the Court announced his retirement from the presidency and from the Bench.', fr: 'Deux sièges étaient vacants au début de 2024, à la suite des démissions du juge AlanHalvorsen le 4 janvier et du juge Karl le 10 janvier ; tous deux ont été pourvus en février. Le juge FighterAce a démissionné en novembre 2024 et le juge ThomasHoraceShaw en décembre 2024. Le juge Alan a été renommé en mars 2025 et a démissionné de nouveau le 28 septembre 2025. Le juge clock a démissionné le 5 février 2026. Le 29 novembre 2026, le Président de la Cour a annoncé son retrait de la présidence et de la Cour.' },

  'cases.title':        { en: 'General List', fr: 'Rôle général' },
  'cases.intro':        { en: 'Every proceeding brought before the Court, from the earliest records to the present. Select a case to open its record. Entries marked as archived are drawn from the case files; a written summary of the Court\u2019s reasoning has been prepared for the cases decided from 2023 onwards.', fr: 'Toutes les instances portées devant la Cour, des premiers dossiers à ce jour. Sélectionnez une affaire pour ouvrir son dossier. Les entrées archivées proviennent des dossiers de procédure ; un résumé rédigé du raisonnement de la Cour existe pour les affaires tranchées à partir de 2023.' },
  'cases.section':      { en: 'In this section', fr: 'Dans cette rubrique' },
  'cases.contentious':  { en: 'Contentious cases', fr: 'Affaires contentieuses' },
  'cases.advisory':     { en: 'Advisory proceedings', fr: 'Procédures consultatives' },
  'cases.bydate':       { en: 'Decisions by date', fr: 'Décisions par date' },
  'cases.institution':  { en: 'Institution of proceedings', fr: 'Introduction de l’instance' },
  'cases.key':          { en: 'Key to status', fr: 'Légende des états' },
  'cases.key1':         { en: 'Decided — judgment or opinion delivered', fr: 'Tranchée — arrêt ou avis rendu' },
  'cases.key2':         { en: 'Withdrawn — discontinued by the applicant', fr: 'Retirée — désistement du requérant' },
  'cases.key3':         { en: 'Declined — not entered on the List', fr: 'Refusée — non inscrite au rôle' },
  'cases.key4':         { en: 'Closed — archived without decision', fr: 'Classée — archivée sans décision' },
  'cases.latest':       { en: 'Latest development', fr: 'Dernier développement' },
  'cases.documents':    { en: 'Documents', fr: 'Documents' },
  'cases.copylink':     { en: 'Copy link to this case', fr: 'Copier le lien de l’affaire' },
  'press.copylink':     { en: 'Copy link to this release', fr: 'Copier le lien du communiqué' },
  'cases.copied':       { en: 'Link copied', fr: 'Lien copié' },

  'press.title':        { en: 'Press Releases', fr: 'Communiqués de presse' },
  'press.intro':        { en: 'Issued by the Registry of the Court. Releases are numbered by year in the order of issue.', fr: 'Publiés par le Greffe de la Cour. Les communiqués sont numérotés par année, dans l’ordre de leur publication.' },
  'press.room':         { en: 'Press Room', fr: 'Salle de presse' },
  'press.releases':     { en: 'Press releases', fr: 'Communiqués de presse' },
  'press.decisions':    { en: 'Decisions of the Court', fr: 'Décisions de la Cour' },
  'press.yearbook':     { en: 'Yearbook of the Court', fr: 'Annuaire de la Cour' },
  'press.no':           { en: 'Press Release No.', fr: 'Communiqué n°' },
  'press.seecase':      { en: 'See case', fr: 'Voir l’affaire' },
  'st.title':           { en: 'Statements and Letters', fr: 'Déclarations et lettres' },
  'st.intro':           { en: 'Letters and statements issued by the Court, its officers and its Members. A statement marked unofficial is issued in a personal capacity and does not reflect the opinion of the Court.', fr: 'Lettres et déclarations émanant de la Cour, de ses responsables et de ses membres. Une déclaration signalée comme non officielle est faite à titre personnel et ne reflète pas l’opinion de la Cour.' },
  'st.room':            { en: 'Statements', fr: 'Déclarations' },
  'st.byyear':          { en: 'By year', fr: 'Par année' },
  'st.all':             { en: 'All', fr: 'Toutes' },
  'st.no':              { en: 'No.', fr: 'N°' },
  'st.Statement':       { en: 'Statement', fr: 'Déclaration' },
  'st.Letter':          { en: 'Letter', fr: 'Lettre' },
  'st.Official':        { en: 'Official', fr: 'Officielle' },
  'st.Unofficial':      { en: 'Unofficial', fr: 'Non officielle' },
  'st.notice':          { en: 'Issued in a personal capacity. This statement does not reflect the opinion of the Court.', fr: 'Publiée à titre personnel. Cette déclaration ne reflète pas l’opinion de la Cour.' },
  'st.back':            { en: 'Back to statements and letters', fr: 'Retour aux déclarations et lettres' },
  'st.copylink':        { en: 'Copy link to this document', fr: 'Copier le lien du document' },
  'st.download':        { en: 'Download the original document', fr: 'Télécharger le document original' },
  'st.nopdf':           { en: 'This browser cannot display the PDF inline.', fr: 'Ce navigateur ne peut pas afficher le PDF.' },
  'st.original':        { en: 'Read the original', fr: 'Lire l’original' },
  'st.signed':          { en: 'Signed', fr: 'Signé' },
  'search.statements':  { en: 'Statements and letters', fr: 'Déclarations et lettres' },

  'pub.title':          { en: 'Publications', fr: 'Publications' },
  'pub.lead':           { en: 'Each volume of the Yearbook records the Court’s composition, judicial activity and administrative developments for its period, in the tradition of the published Annuaires. The summaries do not constitute an interpretation of the decisions; the authoritative texts are the decisions themselves.', fr: 'Chaque volume de l’Annuaire consigne la composition de la Cour, son activité judiciaire et les développements administratifs de la période, dans la tradition des Annuaires publiés. Les résumés ne constituent pas une interprétation des décisions ; les textes faisant foi sont les décisions elles-mêmes.' },
  'pub.yearbook':       { en: 'Yearbook of the International Court of Justice', fr: 'Annuaire de la Cour internationale de Justice' },
  'pub.judgments':      { en: 'Judgments and opinions', fr: 'Arrêts et avis' },
  'pub.statute':        { en: 'Statute of the Court', fr: 'Statut de la Cour' },
  'pub.read':           { en: 'Read this volume', fr: 'Consulter ce volume' },
  'pub.production':     { en: '<b>Production.</b> Volumes are produced by the Registry of the Court and compiled from the case archive and the published judgments and opinions.', fr: '<b>Production.</b> Les volumes sont établis par le Greffe de la Cour à partir des archives des affaires et des arrêts et avis publiés.' },

  'file.title':         { en: 'Filing a Case', fr: 'Saisir la Cour' },
  'file.lead':          { en: 'Proceedings are instituted by a petition filed through the Court’s ticket portal. The Court does not hear ban appeals, administrative complaints, or matters reserved to other organs of the Organisation.', fr: 'L’instance est introduite par une requête déposée via le portail de tickets de la Cour. La Cour ne connaît pas des recours contre les exclusions, des plaintes administratives ni des questions réservées à d’autres organes de l’Organisation.' },
  'file.procedure':     { en: 'Procedure', fr: 'Procédure' },
  'file.s1':            { en: 'Prepare the brief', fr: 'Préparer le mémoire' },
  'file.s1d':           { en: 'Use the Court’s brief template: the parties, the counsel on record, the case presented, the questions of law, and the relief sought. A submission that does not contain a completed brief will be closed.', fr: 'Utilisez le modèle de mémoire de la Cour : les parties, les conseils constitués, l’exposé de l’affaire, les questions de droit et les conclusions. Toute soumission sans mémoire complet sera classée.' },
  'file.s2':            { en: 'Open a ticket', fr: 'Ouvrir un ticket' },
  'file.s2d':           { en: 'Submissions and inquiries go through the Court’s ticket portal. The Registry acknowledges the submission and places it before the Judges.', fr: 'Les soumissions et demandes d’avis passent par le portail de tickets de la Cour. Le Greffe en accuse réception et les soumet aux juges.' },
  'file.s3':            { en: 'Vote to hear', fr: 'Vote sur la recevabilité' },
  'file.s3d':           { en: 'The petition is put to a vote of the Justices. The petitioner is informed whether the Court has decided to hear the matter; the Court may decline where the question falls to another organ.', fr: 'La requête est soumise au vote des juges. Le requérant est informé de la décision de la Cour ; celle-ci peut refuser lorsque la question relève d’un autre organe.' },
  'file.s4':            { en: 'Assignment of the bench', fr: 'Constitution du siège' },
  'file.s4d':           { en: 'On acceptance the President assigns Justices and a case channel is opened. A Justice whose own position is in question recuses, and the Vice-President presides in the President’s absence.', fr: 'Après admission, le Président désigne les juges et un canal d’affaire est ouvert. Le juge dont la situation est en cause se récuse, et le Vice-Président préside en l’absence du Président.' },
  'file.s5':            { en: 'Preliminary matters', fr: 'Questions préliminaires' },
  'file.s5d':           { en: 'The bench settles representation, the order of the questions, admissibility and jurisdiction, and decides any motion to dismiss before the merits.', fr: 'Le siège règle la représentation, l’ordre des questions, la recevabilité et la compétence, et statue sur toute exception d’irrecevabilité avant le fond.' },
  'file.s6':            { en: 'Written proceedings', fr: 'Procédure écrite' },
  'file.s6d':           { en: 'Each party submits its position in turn, followed by rebuttal. The bench may put questions to counsel at its discretion.', fr: 'Chaque partie présente sa position à son tour, puis sa réplique. Le siège peut poser des questions aux conseils à sa discrétion.' },
  'file.s7':            { en: 'Deliberation and delivery', fr: 'Délibéré et prononcé' },
  'file.s7d':           { en: 'The Court deliberates in private. The opinion or judgment is authored by a designated member of the bench; where the bench is divided the vote is recorded. Decisions are final.', fr: 'La Cour délibère en chambre du conseil. L’avis ou l’arrêt est rédigé par un membre désigné du siège ; en cas de partage, le vote est consigné. Les décisions sont définitives.' },
  'file.juris':         { en: 'Jurisdiction', fr: 'Compétence' },
  'file.jurisd':        { en: 'Under Article 24 of the Statute the Court is open to any Member State of the United Nations, every Member being party to the Statute as an addendum to the Charter. Under Article 25 the Court is competent to entertain a dispute where a party seeks the interpretation of treaties.', fr: 'En vertu de l’article 24 du Statut, la Cour est ouverte à tout État Membre des Nations Unies, chaque Membre étant partie au Statut en tant qu’additif à la Charte. En vertu de l’article 25, la Cour est compétente pour connaître d’un différend lorsqu’une partie demande l’interprétation de traités.' },
  'file.whocan':        { en: 'Who may apply', fr: 'Qui peut saisir la Cour' },
  'file.brief':         { en: 'The brief', fr: 'Le mémoire' },
  'file.timing':        { en: 'Timing', fr: 'Délais' },
  'file.appeal':        { en: 'Appeal', fr: 'Recours' },
  'file.pm':            { en: 'Provisional measures', fr: 'Mesures conservatoires' },
  'file.col.proc':      { en: 'Proceeding', fr: 'Procédure' },
  'file.col.who':       { en: 'Who may bring it', fr: 'Qui peut l’introduire' },
  'file.col.what':      { en: 'What the Court decides', fr: 'Ce que la Cour décide' },
  'file.col.section':   { en: 'Section', fr: 'Rubrique' },
  'file.col.content':   { en: 'What goes in it', fr: 'Contenu' },
  'file.col.stage':     { en: 'Stage', fr: 'Étape' },
  'file.col.typical':   { en: 'Typical', fr: 'Durée usuelle' },
  'file.col.note':      { en: 'Note', fr: 'Observation' },
  'file.who1':          { en: 'Any Member State', fr: 'Tout État Membre' },
  'file.who2':          { en: 'A Member State, or an organ of the Organisation', fr: 'Un État Membre ou un organe de l’Organisation' },
  'file.who3':          { en: 'A person removed from an office of the Organisation', fr: 'Une personne démise d’une fonction de l’Organisation' },
  'file.who4':          { en: 'A party to a case already instituted', fr: 'Une partie à une instance déjà introduite' },
  'file.what1':         { en: 'A dispute between States, decided by judgment. Binding and final.', fr: 'Un différend entre États, tranché par arrêt. Obligatoire et définitif.' },
  'file.what2':         { en: 'A question of interpretation, answered by advisory opinion.', fr: 'Une question d’interprétation, tranchée par avis consultatif.' },
  'file.what3':         { en: 'Whether the removal followed the procedure the instruments require.', fr: 'Si la révocation a suivi la procédure prévue par les instruments.' },
  'file.what4':         { en: 'An order preserving the position until the Court decides. May issue the same day.', fr: 'Une ordonnance préservant la situation jusqu’à la décision. Peut être rendue le jour même.' },
  'file.briefd':        { en: 'Every submission is made on the Court’s brief template. A submission without a completed brief is closed without being put to the Judges. The sections below are what the Court looks for, in the order it reads them.', fr: 'Toute soumission se fait sur le modèle de mémoire de la Cour. Une soumission sans mémoire complet est classée sans être soumise aux juges. Les rubriques ci-dessous sont celles que la Cour examine, dans l’ordre où elle les lit.' },
  'file.b1':            { en: 'The applicant and the respondent, by the names under which they are recognised.', fr: 'Le requérant et le défendeur, sous les noms par lesquels ils sont reconnus.' },
  'file.b2':            { en: 'Who appears, and in what capacity. A party may appear for itself.', fr: 'Qui comparaît, et à quel titre. Une partie peut se représenter elle-même.' },
  'file.b3':            { en: 'The facts, in order, with dates. Keep argument out of this part.', fr: 'Les faits, dans l’ordre, avec leurs dates. L’argumentation n’a pas sa place ici.' },
  'file.b4':            { en: 'Each question stated so the Court can answer it as written. Cite the article or resolution engaged.', fr: 'Chaque question formulée de sorte que la Cour puisse y répondre telle quelle. Citez l’article ou la résolution en cause.' },
  'file.b5':            { en: 'What you ask the Court to declare, order or set aside.', fr: 'Ce que vous demandez à la Cour de déclarer, d’ordonner ou d’annuler.' },
  'file.b6':            { en: 'Documents relied on, each linked and named.', fr: 'Les documents invoqués, chacun nommé et accessible par lien.' },
  'file.briefnote':     { en: '<b>Drafting the questions.</b> Most submissions that fail do so here. A question the Court cannot answer as written will be reformulated or left undecided, as happened in the UAE Inquiry, where the third question was withdrawn. State one legal issue per question and name the provision it turns on.', fr: '<b>Rédiger les questions.</b> C’est là que la plupart des soumissions échouent. Une question à laquelle la Cour ne peut répondre telle quelle sera reformulée ou laissée sans réponse, comme dans l’enquête des Émirats, où la troisième question a été retirée. Posez une seule question de droit à la fois et nommez la disposition en cause.' },
  'file.t1':            { en: 'Vote on whether to hear', fr: 'Vote sur la recevabilité' },
  'file.t1v':           { en: '1–2 days', fr: '1 à 2 jours' },
  'file.t1n':           { en: 'The Court may decline where the question falls to another organ.', fr: 'La Cour peut refuser lorsque la question relève d’un autre organe.' },
  'file.t2':            { en: 'Bench assigned, channel opened', fr: 'Siège constitué, canal ouvert' },
  'file.t2v':           { en: 'Same day', fr: 'Le jour même' },
  'file.t2n':           { en: 'A Justice whose own position is in question recuses.', fr: 'Le juge dont la situation est en cause se récuse.' },
  'file.t3':            { en: 'Written proceedings', fr: 'Procédure écrite' },
  'file.t3v':           { en: '1–3 weeks', fr: '1 à 3 semaines' },
  'file.t3n':           { en: 'Statements in turn, then rebuttal, then questions from the bench.', fr: 'Exposés à tour de rôle, puis réplique, puis questions du siège.' },
  'file.t4':            { en: 'Deliberation', fr: 'Délibéré' },
  'file.t4v':           { en: 'Days to weeks', fr: 'De quelques jours à quelques semaines' },
  'file.t4n':           { en: 'In private. Longer where the bench divides or a dissent is written.', fr: 'En chambre du conseil. Plus long en cas de partage ou d’opinion dissidente.' },
  'file.t5':            { en: 'Authoritative text issued', fr: 'Texte faisant foi' },
  'file.t5v':           { en: 'Varies', fr: 'Variable' },
  'file.t5n':           { en: 'The Court may give its conclusion first and ask that it not be circulated until the signed text follows.', fr: 'La Cour peut communiquer sa conclusion d’abord, en demandant qu’elle ne soit pas diffusée avant le texte signé.' },
  'file.jurisd2':       { en: 'Jurisdiction is settled before the merits. In Antarctica v. New Zealand the respondent argued that the applicant was not a State entitled to petition; the Court held that it is open to any Member, every Member being party to the Statute, and disposed of that objection before hearing the case itself.', fr: 'La compétence est tranchée avant le fond. Dans Antarctique c. Nouvelle-Zélande, le défendeur soutenait que le requérant n’était pas un État habilité à saisir la Cour ; celle-ci a jugé qu’elle est ouverte à tout Membre, chaque Membre étant partie au Statut, et a écarté cette exception avant d’examiner l’affaire.' },
  'pub.pdf':            { en: 'PDF', fr: 'PDF' },
  'pub.online':         { en: 'Read online', fr: 'Lire en ligne' },
  'file.instruments':   { en: 'Instruments', fr: 'Instruments' },
  'file.notbefore':     { en: 'Not before this Court', fr: 'Hors de la compétence de la Cour' },
  'file.nb1':           { en: '<b>Ban appeals.</b> Directed to the UPB server since 10 January 2023.', fr: '<b>Recours contre les exclusions.</b> Renvoyés au serveur UPB depuis le 10 janvier 2023.' },
  'file.nb2':           { en: '<b>Administrative matters.</b> Referred to the United Nations administration team, as in the petition declined on 13 May 2023.', fr: '<b>Questions administratives.</b> Renvoyées à l’équipe d’administration des Nations Unies, comme pour la requête refusée le 13 mai 2023.' },
  'file.nb3':           { en: '<b>Transfers of land.</b> Processed by the Department of Political Affairs, peaceful or by annexation.', fr: '<b>Transferts de territoire.</b> Traités par le Département des affaires politiques, pacifiques ou par annexion.' },
  'file.nb4':           { en: '<b>Political ramifications.</b> Reserved to the General Assembly and the Security Council.', fr: '<b>Conséquences politiques.</b> Réservées à l’Assemblée générale et au Conseil de sécurité.' },

  'search.title':       { en: 'Search results', fr: 'Résultats de la recherche' },
  'search.for':         { en: 'results for', fr: 'résultats pour' },
  'search.for1':        { en: 'result for', fr: 'résultat pour' },
  'search.none':        { en: 'Nothing matched that search. Try a case name, a party, a date, or a term such as “annexation” or “subpoena”.', fr: 'Aucun résultat. Essayez un nom d’affaire, une partie, une date ou un terme tel que « annexion » ou « assignation ».' },
  'search.empty':       { en: 'Type something in the search box to look through the cases, press releases, Members of the Court and publications.', fr: 'Saisissez un terme pour parcourir les affaires, les communiqués, les membres de la Cour et les publications.' },
  'search.cases':       { en: 'Cases', fr: 'Affaires' },
  'search.press':       { en: 'Press releases', fr: 'Communiqués' },
  'search.members':     { en: 'Members of the Court', fr: 'Membres de la Cour' },
  'search.publications':{ en: 'Publications', fr: 'Publications' },
  'search.count':       { en: 'results', fr: 'résultats' },

  'lang.notice':        { en: '', fr: 'Les documents de la Cour — intitulés d’affaires, décisions et communiqués — sont présentés dans la langue dans laquelle ils ont été publiés. Les arrêts et avis sont rendus en anglais et en français, le texte anglais faisant foi.' },

  'foot.court':         { en: 'The Court', fr: 'La Cour' },
  'foot.registry':      { en: 'The Registry', fr: 'Le Greffe' },
  'foot.statute':       { en: 'Statute of the Court', fr: 'Statut de la Cour' },
  'foot.juris':         { en: 'Jurisdiction', fr: 'Compétence' },
  'foot.cases':         { en: 'Cases', fr: 'Affaires' },
  'foot.institute':     { en: 'Institute proceedings', fr: 'Introduire une instance' },
  'foot.pressandpub':   { en: 'Press and publications', fr: 'Presse et publications' },
  'foot.hague':         { en: 'Peace Palace, The Hague', fr: 'Palais de la Paix, La Haye' },
  'foot.disclaimer':    { en: 'The ICJ is not affiliated with, endorsed by or connected to the United Nations, International Court of Justice, or Roblox Corporation. Roblox is a trademark of Roblox Corporation.', fr: 'La CIJ n’est ni affiliée, ni approuvée, ni liée à l’Organisation des Nations Unies, à la Cour internationale de Justice ou à Roblox Corporation. Roblox est une marque de Roblox Corporation.' },
  'foot.auth':          { en: 'Done in English and in French, the English text being authoritative.', fr: 'Fait en anglais et en français, le texte anglais faisant foi.' }
};

const KEY = 'icj.lang';

export function currentLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && LANGS[q]) return q;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && LANGS[saved]) return saved;
  } catch (_) { /* private mode */ }
  return 'en';
}

export function t(key, lang) {
  const s = STRINGS[key];
  if (!s) return key;
  return s[lang] ?? s.en;
}

/** Swap every [data-i18n] node on the page into `lang`. */
export function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n, lang);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml, lang);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPh, lang);
  });
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.classList.toggle('cur', el.dataset.lang === lang);
  });
  const notice = document.getElementById('langnotice');
  if (notice) {
    const msg = t('lang.notice', lang);
    notice.innerHTML = msg;
    notice.hidden = !msg;
  }
  try { localStorage.setItem(KEY, lang); } catch (_) { /* private mode */ }
}
