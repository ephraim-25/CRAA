import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Modal, Card, Button } from './ui';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAnalysisModal: () => void;
}

const PACKAGES = [
  {
    name: 'Pack Microbiologie Standard',
    price: '45 USD',
    target: 'Boulangeries, Transformateurs, Eaux',
    features: [
      'Dénombrement des germes aérobies mésophiles',
      'Coliformes totaux & E. coli',
      'Levures et moisissures',
      'Bulletin officiel CRAA en 3 à 5 jours',
    ],
    highlight: false,
  },
  {
    name: 'Pack Physico-Chimie & Nutrition',
    price: '75 USD',
    target: 'Minoteries, Céréales, Huileries',
    features: [
      'Humidité et taux de matière sèche',
      'Teneur en protéines brutes (Kjeldahl)',
      'Matières grasses totales (Soxhlet)',
      'Taux de cendres et matières minérales',
      'Tableau d’étiquetage nutritionnel standard',
    ],
    highlight: false,
  },
  {
    name: 'Pack Homologation OCC & Export',
    price: '150 USD',
    target: 'Industriels, Import/Export, SADC',
    features: [
      'Microbiologie complète + Pathogènes',
      'Dosage des Aflatoxines & Mycotoxines (HPLC)',
      'Dépistage des métaux lourds (Plomb, Cadmium)',
      'Certificat officiel de conformité sanitaire CRAA',
      'Assistance pour le dossier d’homologation OCC',
    ],
    highlight: true,
  },
];

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  onOpenAnalysisModal,
}) => {
  const orderPack = () => {
    onClose();
    onOpenAnalysisModal();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Grille Tarifaire Indicative — Packs & Forfaits d’Analyses CRAA (2026)"
      maxWidth="max-w-4xl"
    >
      <div className="p-6 space-y-6">
        <p className="text-sm text-muted">
          Ces tarifs officiels s'appliquent aux analyses exécutées dans les laboratoires du CRAA à Lubumbashi. Des remises dégressives sont accordées aux coopératives agricoles et aux commandes groupées (+10 échantillons).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, i) => (
            <Card
              key={i}
              bare
              className={`relative flex flex-col p-5 ${
                pkg.highlight ? 'border-accent' : ''
              }`}
            >
              {pkg.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-on-accent text-caption font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                  Recommandé OCC
                </span>
              )}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-ink">{pkg.name}</h4>
                <div className="text-2xl font-bold text-ink">
                  {pkg.price}
                  <span className="text-xs text-muted font-normal"> / échantillon</span>
                </div>
                <p className="text-xs text-muted">{pkg.target}</p>

                <ul className="pt-3 border-t border-line space-y-2 text-sm text-muted">
                  {pkg.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-auto">
                <Button
                  variant={pkg.highlight ? 'primary' : 'secondary'}
                  size="sm"
                  className="w-full"
                  onClick={orderPack}
                >
                  Commander ce Pack
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="rounded-xl border border-line bg-bg p-4 flex items-center justify-between flex-wrap gap-3 text-sm">
          <p className="text-muted">
            <strong className="text-ink">Analyses à la carte :</strong> Détermination du pH (15 USD), Acidité titrable (20 USD), Test d’insolubles (20 USD), Numération Salmonelle (30 USD).
          </p>
          <Button variant="link" size="sm" onClick={orderPack} icon={<ArrowRight className="w-4 h-4" />}>
            Calculer un devis personnalisé
          </Button>
        </div>
      </div>
    </Modal>
  );
};
