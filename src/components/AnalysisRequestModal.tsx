import React, { useState } from 'react';
import { X, FlaskConical, CheckCircle2, ShieldCheck, HelpCircle, Calculator, Send, Building, Phone, Mail, FileText, Info } from 'lucide-react';
import { AnalysisRequestFormData } from '../types';

interface AnalysisRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AVAILABLE_ANALYSES = [
  { id: 'microbio-base', label: 'Microbiologie Standard (Coliformes, E. Coli, Mésophiles)', price: 45, lab: 'Microbiologie' },
  { id: 'microbio-patho', label: 'Recherche Pathogènes Spécifiques (Salmonella, Listeria, Staph)', price: 60, lab: 'Microbiologie' },
  { id: 'physico-prox', label: 'Composition Centésimale (Humidité, Cendres, Matières Grasses, Protéines)', price: 75, lab: 'Physico-Chimie' },
  { id: 'aflatoxines', label: 'Dosage Mycotoxines & Aflatoxines Totales (HPLC)', price: 80, lab: 'Physico-Chimie' },
  { id: 'metaux-lourds', label: 'Recherche Métaux Lourds (Plomb, Cadmium, Mercure, Fer)', price: 90, lab: 'Physico-Chimie' },
  { id: 'eau-potabilite', label: 'Pack Potabilité Eau Industrielle & Boisson (Complet)', price: 85, lab: 'Microbio & Chimie' },
  { id: 'certif-occ', label: 'Dossier Technique & Bulletin Certifié Homologation OCC', price: 120, lab: 'Certification' },
];

export const AnalysisRequestModal: React.FC<AnalysisRequestModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<AnalysisRequestFormData>({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    city: 'Lubumbashi',
    productType: 'Farine de Maïs / Semoule',
    sampleQuantity: '2 échantillons (1 kg)',
    analysisTypes: ['microbio-base', 'physico-prox'],
    urgency: 'standard',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleAnalysis = (id: string) => {
    setFormData((prev) => {
      const exists = prev.analysisTypes.includes(id);
      return {
        ...prev,
        analysisTypes: exists
          ? prev.analysisTypes.filter((t) => t !== id)
          : [...prev.analysisTypes, id],
      };
    });
  };

  const calculatedBasePrice = formData.analysisTypes.reduce((acc, currentId) => {
    const item = AVAILABLE_ANALYSES.find((a) => a.id === currentId);
    return acc + (item ? item.price : 0);
  }, 0);

  const estimatedTotal = formData.urgency === 'express' ? Math.round(calculatedBasePrice * 1.35) : calculatedBasePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-emerald-950 px-6 py-4 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-800 text-amber-400 border border-amber-500/30">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Demande Officielle d’Analyse & Devis</h3>
              <p className="text-xs text-emerald-300">
                Centre de Recherche en Agro-Alimentaire (CRAA - Lubumbashi / Kinshasa)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-emerald-900 transition-colors"
            aria-label="Fermer le formulaire"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-800">
          {isSubmitted ? (
            <div className="py-10 text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-900">
                Demande transmise avec succès !
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Votre dossier de pré-dépôt a été enregistré sous la référence <strong>CRAA-REC-{Math.floor(100000 + Math.random() * 900000)}</strong>. Le secrétariat technique du CRAA vous contactera sous 24h ouvrées pour la réception des échantillons.
              </p>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-left space-y-1.5">
                <div className="font-bold text-slate-800">Consignes de conditionnement :</div>
                <div>• Échantillons solides : min. 500g sous sachet stérile fermé.</div>
                <div>• Échantillons liquides : min. 1L sous flaconnage étanche.</div>
                <div>• Adresse de dépôt : CRAA Siège, Av. du CRAA, Lubumbashi.</div>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold px-6 py-2.5 rounded-lg text-sm"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Top Banner Notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start space-x-3 text-xs text-amber-900">
                <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p>
                  Ce formulaire permet aux industriels, minoteries, boulangeries, coopératives et chercheurs d'estimer leurs coûts et de pré-enregistrer leurs lots pour un traitement prioritaire.
                </p>
              </div>

              {/* Section 1: Identification */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-1">
                  1. Identification du Demandeur
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Entreprise / Coopérative / Demandeur *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Minoterie du Katanga SARL"
                      value={formData.organizationName}
                      onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nom du Contact / Responsable Qualité *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Ir. Marc Mukendi"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Professionnel *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="qualite@entreprise.cd"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+243 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Matrix / Sample Details */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b pb-1">
                  2. Matrice & Type de Produit
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Catégorie de Denrée
                    </label>
                    <select
                      value={formData.productType}
                      onChange={(e) => setFormData({ ...formData, productType: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700 bg-white"
                    >
                      <option>Farine de Maïs / Semoule</option>
                      <option>Farine de Manioc (HQCF) / Panifiable</option>
                      <option>Soja / Légumineuses / Aliments enrichis</option>
                      <option>Eau de table / Boisson gazeuse / Jus</option>
                      <option>Huile végétale / Corps gras</option>
                      <option>Produits laitiers / Viandes / Poissons</option>
                      <option>Conserves & Produits transformés</option>
                      <option>Autre matrice alimentaire</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Quantité & Nombre de lots
                    </label>
                    <input
                      type="text"
                      value={formData.sampleQuantity}
                      onChange={(e) => setFormData({ ...formData, sampleQuantity: e.target.value })}
                      placeholder="Ex: 3 échantillons de 500g"
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Ville de Dépôt
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-700 bg-white"
                    >
                      <option>Lubumbashi (Laboratoire Principal)</option>
                      <option>Kinshasa (Antenne de Liaison CRAA)</option>
                      <option>Kolwezi / Likasi (Point Relais)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Analysis Selection & Calculator */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b pb-1">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    3. Paramètres & Analyses Requises
                  </h4>
                  <span className="text-xs text-emerald-800 font-semibold">
                    {formData.analysisTypes.length} paramètre(s) sélectionné(s)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AVAILABLE_ANALYSES.map((analysis) => {
                    const isChecked = formData.analysisTypes.includes(analysis.id);
                    return (
                      <label
                        key={analysis.id}
                        className={`p-3 rounded-lg border text-xs flex items-start space-x-2.5 cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-emerald-50 border-emerald-700 text-emerald-950 font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAnalysis(analysis.id)}
                          className="mt-0.5 rounded text-emerald-800 focus:ring-emerald-700"
                        />
                        <div className="flex-1">
                          <div className="leading-tight">{analysis.label}</div>
                          <div className="flex justify-between items-center mt-1 text-[11px] text-slate-500">
                            <span>Lab: {analysis.lab}</span>
                            <span className="font-bold text-emerald-800">{analysis.price} USD</span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Urgency & Total Calculator Card */}
              <div className="bg-emerald-950 text-white p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-emerald-300 font-semibold uppercase">
                    Délai de Traitement
                  </div>
                  <div className="flex items-center space-x-4 mt-1">
                    <label className="flex items-center space-x-1.5 text-xs cursor-pointer">
                      <input
                        type="radio"
                        name="urgency"
                        checked={formData.urgency === 'standard'}
                        onChange={() => setFormData({ ...formData, urgency: 'standard' })}
                      />
                      <span>Standard (3 - 5 jours)</span>
                    </label>
                    <label className="flex items-center space-x-1.5 text-xs cursor-pointer">
                      <input
                        type="radio"
                        name="urgency"
                        checked={formData.urgency === 'express'}
                        onChange={() => setFormData({ ...formData, urgency: 'express' })}
                      />
                      <span className="text-amber-400 font-bold">Express 48h (+35%)</span>
                    </label>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-300">Estimation Devis Indicatif :</div>
                  <div className="text-2xl font-extrabold text-amber-400">
                    ~ {estimatedTotal} USD <span className="text-xs text-slate-400 font-normal">/ échantillon</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-emerald-950" />
                  <span>Soumettre ma Demande au CRAA</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
