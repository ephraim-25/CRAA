import React from 'react';
import { X, Check, ShieldCheck, ArrowRight, Download, FlaskConical } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAnalysisModal: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  onOpenAnalysisModal,
}) => {
  if (!isOpen) return null;

  const packages = [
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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-emerald-950 p-6 text-white flex items-center justify-between border-b border-emerald-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Grille Tarifaire Indicative
            </span>
            <h3 className="text-xl font-bold">Packs & Forfaits d’Analyses CRAA (2026)</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-emerald-900 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <p className="text-sm text-slate-600">
            Ces tarifs officiels s'appliquent aux analyses exécutées dans les laboratoires du CRAA à Lubumbashi. Des remises dégressives sont accordées aux coopératives agricoles et aux commandes groupées (+10 échantillons).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className={`rounded-xl p-5 flex flex-col justify-between border transition-all ${
                  pkg.highlight
                    ? 'bg-emerald-50/70 border-emerald-700 shadow-md ring-2 ring-amber-400/40 relative'
                    : 'bg-white border-slate-200'
                }`}
              >
                {pkg.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                    Recommandé OCC
                  </span>
                )}
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-slate-900">{pkg.name}</h4>
                  <div className="text-2xl font-extrabold text-emerald-950 font-display">
                    {pkg.price}
                    <span className="text-xs text-slate-500 font-normal"> / échantillon</span>
                  </div>
                  <p className="text-xs text-emerald-800 font-medium">{pkg.target}</p>
                  
                  <div className="pt-3 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                    {pkg.features.map((feat, j) => (
                      <div key={j} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAnalysisModal();
                    }}
                    className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      pkg.highlight
                        ? 'bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-sm'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    Commander ce Pack
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between flex-wrap gap-3">
            <div>
              <strong>Analyses à la carte :</strong> Détermination du pH (15 USD), Acidité titrable (20 USD), Test d’insolubles (20 USD), Numération Salmonelle (30 USD).
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenAnalysisModal();
              }}
              className="text-emerald-800 font-bold hover:underline inline-flex items-center space-x-1"
            >
              <span>Calculer un devis personnalisé</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
