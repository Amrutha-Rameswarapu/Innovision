
import React from 'react';
import { ExternalLink, Landmark, ShieldCheck, Wallet, Tractor } from 'lucide-react';
import { Scheme } from '../types';

const SCHEMES: Scheme[] = [
  {
    title: "PM-KISAN",
    description: "Pradhan Mantri Kisan Samman Nidhi provides ₹6,000 per year in three installments to small and marginal farmers.",
    category: "Financial Support",
    link: "https://pmkisan.gov.in/"
  },
  {
    title: "PMFBY",
    description: "Pradhan Mantri Fasal Bima Yojana is a crop insurance scheme protecting against yield losses due to natural calamities.",
    category: "Insurance",
    link: "https://pmfby.gov.in/"
  },
  {
    title: "KCC",
    description: "Kisan Credit Card provides farmers with timely access to credit for their cultivation and other needs.",
    category: "Credit",
    link: "https://www.myscheme.gov.in/schemes/kcc"
  },
  {
    title: "Soil Health Card",
    description: "Helps farmers understand their soil quality and the correct dosage of fertilizers to use.",
    category: "Technical Support",
    link: "https://soilhealth.dac.gov.in/"
  }
];

const GovSchemes: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-green-900 mb-2">Government Schemes for Farmers</h2>
        <p className="text-green-700">Explore financial, technical, and insurance support provided by the Indian Government.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SCHEMES.map((scheme, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-green-50 p-3 rounded-xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                {scheme.category === "Financial Support" && <Wallet size={24} />}
                {scheme.category === "Insurance" && <ShieldCheck size={24} />}
                {scheme.category === "Credit" && <Landmark size={24} />}
                {scheme.category === "Technical Support" && <Tractor size={24} />}
              </div>
              <span className="text-xs font-semibold text-green-600 uppercase tracking-wider bg-green-50 px-2 py-1 rounded">
                {scheme.category}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{scheme.title}</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {scheme.description}
            </p>
            <a 
              href={scheme.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800 transition-colors"
            >
              Learn More <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
      
      <div className="mt-12 bg-green-50 rounded-2xl p-8 border border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4">Need help applying?</h3>
        <p className="text-green-800 mb-6">
          I can guide you through the documents needed or the eligibility criteria for any of these schemes. Just ask me in the chat!
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-green-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-green-700 transition-colors">
            Ask about PM-KISAN
          </button>
          <button className="bg-green-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-green-700 transition-colors">
            Eligibility for PMFBY
          </button>
        </div>
      </div>
    </div>
  );
};

export default GovSchemes;
