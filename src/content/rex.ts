// Synthèses anonymisées rédigées à partir de supports internes. Aucun nom de client, aucun extrait brut, aucun résultat inventé.

export type RexStatus = 'realise' | 'proposition' | 'en-cours' | 'a-confirmer'

export const statusLabels: Record<RexStatus, string> = {
  realise: 'Mission réalisée',
  proposition: 'Proposition commerciale',
  'en-cours': 'Projet en cours',
  'a-confirmer': 'Statut à confirmer',
}

export interface RexStage {
  label: string
  detail: string
}

export interface Rex {
  id: string
  theme: string
  client: string
  programme: string
  status: RexStatus
  statusNote: string
  context: string
  problem: string
  stages: RexStage[]
  results: string
  lessons: string[]
}

export const rexList: Rex[] = [
  {
    id: 'factory',
    theme: 'Industrialisation de l’AI Factory',
    client: 'Maison de luxe internationale',
    programme: 'GenAI Factory Operation',
    status: 'proposition',
    statusNote: 'Proposition technique, issue non confirmée.',
    context: 'Passer à l’échelle les cas d’usage GenAI sur un périmètre métier étendu.',
    problem: 'Qualifier vite des demandes nombreuses tout en sécurisant architecture, sécurité, conformité et budgets.',
    stages: [
      { label: 'Cockpit', detail: 'Intake unique, triage, faisabilité et dimensionnement, scoring valeur / risque, décision Gate 1, préparation du backlog.' },
      { label: 'Studio', detail: 'Squads agiles, design de l’expérience et des agents, Definition of Ready IA, évaluation continue.' },
      { label: 'Opérations', detail: 'Supervision, cycle de vie des modèles, gouvernance performance / conformité / coûts, amélioration continue.' },
      { label: 'Unités d’œuvre', detail: 'Blocs standardisés à périmètre fixe pour rendre budgets et capacité prévisibles.' },
    ],
    results: 'Aucun résultat mesuré : il s’agit d’une proposition. Ses engagements ne sont pas des constats.',
    lessons: [
      'Le Cockpit est un modèle direct pour qualifier les demandes Digital Mode.',
      'Les unités d’œuvre relient prévision de charge et maîtrise du P&L.',
      'Évaluation et Definition of Ready sécurisent la qualité des agents.',
    ],
  },
  {
    id: 'process',
    theme: 'Transformation et agentisation des processus',
    client: 'Groupe international de services',
    programme: 'Agentic AI — Process Transformation',
    status: 'a-confirmer',
    statusNote: 'Support méthodologique client : mission réalisée ou proposition, à qualifier avec l’équipe compte.',
    context: 'Transformer des fonctions support et leurs macro-processus avec l’IA agentique.',
    problem: 'De nombreux processus et irritants : où placer les agents, et comment garantir leur fiabilité ?',
    stages: [
      { label: 'Cadrer', detail: 'Cartographie des macro-processus, enquête irritants, readiness data / IA, matrice bénéfices / faisabilité.' },
      { label: 'Diagnostiquer', detail: 'Value Stream Mapping, observations terrain, leviers d’optimisation et tâches confiables aux agents.' },
      { label: 'Redessiner', detail: 'Processus cible conçu from scratch, l’agent intégré comme un nouvel acteur du processus.' },
      { label: 'Simuler', detail: 'Agents simulés avec les métiers ; risques évalués : hallucination, sécurité, traçabilité, responsabilité.' },
    ],
    results: 'Non documentés dans les sources disponibles.',
    lessons: [
      'Redessiner le processus avant de choisir l’outil.',
      'Simuler les agents avec les métiers avant de construire.',
      'Expliciter la responsabilité humaine à chaque étape.',
    ],
  },
  {
    id: 'demande',
    theme: 'Qualification et priorisation des demandes',
    client: 'Opérateur de services grand public',
    programme: 'Cadrage d’un studio agentique',
    status: 'proposition',
    statusNote: 'Proposition de cadrage ; statut d’exécution à confirmer.',
    context: 'Mettre en place un studio agentique et son processus de gestion de la demande.',
    problem: 'Un backlog de cas d’usage qui ne fait que grossir, sans critères d’arbitrage partagés.',
    stages: [
      { label: 'Top-down', detail: 'Cartographie des zones à fort potentiel et choix d’un domaine prioritaire.' },
      { label: 'Bottom-up', detail: 'Priorisation des macro-processus et des produits par matrice et scoring.' },
      { label: 'Scoring', detail: 'Grille de scoring d’opportunités à pondération co-construite avec les décideurs.' },
      { label: 'Gestion de la demande', detail: 'Point d’entrée unique, format de demande, grille de priorisation, comités.' },
    ],
    results: 'Non documentés dans les sources disponibles.',
    lessons: [
      'Une entrée unique et une grille partagée sont le socle de la qualification.',
      'Une pondération co-construite légitime les arbitrages.',
      'Raisonner en produits transverses à plusieurs processus.',
    ],
  },
]
