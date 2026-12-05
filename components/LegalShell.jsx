import LegacyPage from '@/components/LegacyPage';
// Use the same full public chrome, menu, Saved Looks and footer as the catalogue.
export default function LegalShell({slug}){return <LegacyPage slug={slug} policySlug={slug}/>;}
