// Contenu de démonstration : exemples hypothétiques à confirmer en ateliers. Aucun chiffre réel.

export type Role = 'CP' | 'PO' | 'Design' | 'Management'

export const roleLabels: Record<Role, string> = {
  CP: 'Chefs de projet',
  PO: 'Product Owners',
  Design: 'Designers',
  Management: 'Management',
}

export interface Opportunity {
  id: string
  role: Role
  title: string
  benefit: string
  data: string
  decision: string
}

export const opportunities: Opportunity[] = [
  { id: 'risques', role: 'CP', title: 'Suivi des risques et dépendances',
    benefit: 'Détecter plus tôt les glissements et les dépendances bloquantes entre projets.',
    data: 'Plannings, jalons, comptes rendus, tickets et points d’avancement.',
    decision: 'Le chef de projet arbitre les plans de mitigation et l’escalade.' },
  { id: 'charge', role: 'CP', title: 'Prévision de charge',
    benefit: 'Anticiper les tensions de capacité avant qu’elles ne bloquent les équipes.',
    data: 'Capacités par équipe, historique des estimations, calendrier des demandes.',
    decision: 'Le management valide les réallocations et les renforts.' },
  { id: 'qualification', role: 'PO', title: 'Qualification des demandes',
    benefit: 'Recevoir des demandes complètes, comparables et rapprochées de l’existant.',
    data: 'Formulaires de demande, backlog, initiatives passées et en cours.',
    decision: 'Le PO valide la complétude et l’éligibilité de la demande.' },
  { id: 'roi', role: 'PO', title: 'Estimation de ROI',
    benefit: 'Documenter des hypothèses coûts / bénéfices explicites et discutables.',
    data: 'Référentiels de coûts, KPI métiers de référence, retours d’initiatives similaires.',
    decision: 'Le sponsor métier retient ou corrige les hypothèses de valeur.' },
  { id: 'backlog', role: 'PO', title: 'Priorisation du backlog',
    benefit: 'Préparer des arbitrages argumentés, alignés sur les critères partagés.',
    data: 'Backlog, critères de priorisation, capacité disponible, dépendances.',
    decision: 'Le PO et les parties prenantes arrêtent l’ordre de priorité.' },
  { id: 'recherche', role: 'Design', title: 'Synthèse de recherche utilisateur',
    benefit: 'Accélérer la mise en forme des enseignements issus des entretiens et tests.',
    data: 'Verbatims, notes d’entretiens, résultats de tests utilisateurs.',
    decision: 'Le designer interprète les insights et oriente les choix de conception.' },
  { id: 'parcours', role: 'Design', title: 'Analyse de parcours',
    benefit: 'Repérer les points de friction et formuler des hypothèses d’amélioration.',
    data: 'Analytics de parcours, retours clients, cartographies existantes.',
    decision: 'Le designer et le PO choisissent les hypothèses à tester.' },
  { id: 'cockpit', role: 'Management', title: 'Cockpit prédictif du portefeuille',
    benefit: 'Visualiser valeur, charge et risques pour anticiper plutôt que réagir.',
    data: 'Portefeuille projets, capacité, budgets, indicateurs de valeur.',
    decision: 'Le management arbitre les investissements et les priorités.' },
]

export type Actor = 'agent' | 'data' | 'human'

export const actorLabels: Record<Actor, string> = {
  agent: 'Action agent',
  data: 'Données mobilisées',
  human: 'Validation humaine',
}

export interface FlowStep {
  n: number
  title: string
  classic: string
  target: string
  actors: Actor[]
}

export const flowSteps: FlowStep[] = [
  { n: 1, title: 'Réception de la demande', classic: 'Mail, réunion ou message, formats hétérogènes',
    target: 'Point d’entrée unique, demande structurée', actors: ['agent', 'data'] },
  { n: 2, title: 'Contrôle de complétude', classic: 'Relances manuelles pour compléter',
    target: 'L’agent signale les informations manquantes', actors: ['agent'] },
  { n: 3, title: 'Rapprochement d’initiatives', classic: 'Dépend de la mémoire des équipes',
    target: 'Recherche d’initiatives similaires ou en cours', actors: ['agent', 'data'] },
  { n: 4, title: 'Hypothèses de charge', classic: 'Estimation au cas par cas',
    target: 'Pré-estimation sur la base de l’historique', actors: ['agent', 'data', 'human'] },
  { n: 5, title: 'Hypothèses coûts / bénéfices', classic: 'Rarement formalisées',
    target: 'Hypothèses explicites, sourcées et ajustables', actors: ['agent', 'data', 'human'] },
  { n: 6, title: 'Risques et dépendances', classic: 'Découverts en cours de projet',
    target: 'Identification anticipée et documentée', actors: ['agent', 'data'] },
  { n: 7, title: 'Recommandation de priorité', classic: 'Arbitrage réactif en comité',
    target: 'Recommandation avec niveau de confiance', actors: ['agent'] },
  { n: 8, title: 'Décision humaine tracée', classic: 'Décision peu documentée',
    target: 'Arbitrage humain, justifié et historisé', actors: ['human'] },
]

export type Level = 'Élevée' | 'Moyenne' | 'Faible' | 'Élevé' | 'Moyen' | 'Faible '

export interface MatrixItem {
  id: string
  label: string
  value: 'high' | 'low'
  feasibility: 'high' | 'low'
  x: number
  y: number
  rationale: string
  filters: { risque: string; frequence: string; criticite: string; supervision: string }
  kpi: string
}

export const matrixItems: MatrixItem[] = [
  { id: 'a', label: 'Contrôle de complétude des demandes', value: 'high', feasibility: 'high', x: 74, y: 24,
    rationale: 'Tâche fréquente, règles explicites, gain de délai direct sur la qualification.',
    filters: { risque: 'Faible', frequence: 'Quotidienne', criticite: 'Modérée', supervision: 'Ponctuelle' },
    kpi: 'Taux de demandes complètes' },
  { id: 'b', label: 'Cockpit prédictif du portefeuille', value: 'high', feasibility: 'low', x: 26, y: 20,
    rationale: 'Fort levier de décision, mais dépend de données de coûts et de capacité consolidées.',
    filters: { risque: 'Modéré', frequence: 'Mensuelle', criticite: 'Élevée', supervision: 'Forte' },
    kpi: 'Temps de préparation des arbitrages' },
  { id: 'c', label: 'Synthèse de recherche utilisateur', value: 'low', feasibility: 'high', x: 70, y: 72,
    rationale: 'Mise en œuvre accessible, gain de temps local, impact décisionnel plus limité.',
    filters: { risque: 'Faible', frequence: 'Par étude', criticite: 'Faible', supervision: 'Relecture' },
    kpi: 'Satisfaction utilisateur' },
  { id: 'd', label: 'Estimation de ROI automatisée', value: 'low', feasibility: 'low', x: 28, y: 74,
    rationale: 'Sans baseline ni référentiel de coûts, la valeur produite resterait fragile.',
    filters: { risque: 'Élevé', frequence: 'Par demande', criticite: 'Élevée', supervision: 'Forte' },
    kpi: 'Précision des estimations' },
]

export const kpis = [
  'Délai de qualification',
  'Taux de demandes complètes',
  'Précision des estimations',
  'Temps de préparation des arbitrages',
  'Satisfaction utilisateur',
  'Coût total d’exploitation',
]
