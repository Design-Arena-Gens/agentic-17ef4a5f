'use client';

import { useState } from 'react';
import { Download, Sparkles, TrendingUp, Users, DollarSign, Target, BarChart3 } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    industry: '',
    company: '',
    product: '',
    targetMarket: '',
    competitors: '',
    budget: '',
    timeline: ''
  });

  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const generatePrompt = () => {
    setLoading(true);

    const prompt = `# Analisi di Mercato Completa

## 1. PANORAMICA GENERALE
${formData.industry ? `- **Settore**: ${formData.industry}` : '- **Settore**: [Specificare il settore di riferimento]'}
${formData.company ? `- **Azienda**: ${formData.company}` : '- **Azienda**: [Nome dell\'azienda]'}
${formData.product ? `- **Prodotto/Servizio**: ${formData.product}` : '- **Prodotto/Servizio**: [Descrizione dettagliata]'}

## 2. ANALISI DEL MERCATO TARGET
${formData.targetMarket ? `**Mercato obiettivo**: ${formData.targetMarket}` : '**Mercato obiettivo**: [Definire il mercato target]'}

### 2.1 Dimensione del Mercato (TAM, SAM, SOM)
- **TAM (Total Addressable Market)**: [Dimensione totale del mercato]
- **SAM (Serviceable Available Market)**: [Porzione del mercato raggiungibile]
- **SOM (Serviceable Obtainable Market)**: [Quota di mercato realisticamente ottenibile]

### 2.2 Segmentazione del Mercato
- **Demografia**: Età, genere, reddito, istruzione, occupazione
- **Geografia**: Aree geografiche prioritarie
- **Psicografia**: Stili di vita, valori, interessi
- **Comportamento**: Abitudini d'acquisto, fedeltà al brand, utilizzo del prodotto

### 2.3 Tendenze di Mercato
- Trend macro-economici rilevanti
- Cambiamenti normativi e regolamentari
- Innovazioni tecnologiche nel settore
- Comportamenti emergenti dei consumatori
- Crescita prevista (CAGR) nei prossimi 3-5 anni

## 3. ANALISI COMPETITIVA
${formData.competitors ? `**Principali competitor**: ${formData.competitors}` : '**Principali competitor**: [Elencare i competitor principali]'}

### 3.1 Competitor Diretti
Per ciascun competitor analizzare:
- Quote di mercato
- Posizionamento
- Punti di forza
- Punti di debolezza
- Strategie di pricing
- Canali di distribuzione
- Strategie di marketing

### 3.2 Competitor Indiretti
- Soluzioni alternative
- Prodotti sostitutivi

### 3.3 Barriere all'Ingresso
- Investimenti iniziali richiesti
- Tecnologie proprietarie
- Regolamentazioni
- Network effects
- Fedeltà al brand esistente

## 4. ANALISI SWOT

### Strengths (Punti di Forza)
- [Elencare i punti di forza interni]

### Weaknesses (Punti di Debolezza)
- [Elencare i punti di debolezza interni]

### Opportunities (Opportunità)
- [Elencare le opportunità esterne]

### Threats (Minacce)
- [Elencare le minacce esterne]

## 5. ANALISI DEI CLIENTI

### 5.1 Buyer Personas
Creare profili dettagliati per ciascun segmento:
- Nome e descrizione del persona
- Dati demografici
- Obiettivi e sfide
- Pain points
- Canali preferiti
- Processo decisionale
- Budget disponibile

### 5.2 Customer Journey
- **Awareness**: Come i clienti scoprono il prodotto/servizio
- **Consideration**: Cosa valutano prima dell'acquisto
- **Decision**: Fattori decisivi nell'acquisto
- **Retention**: Strategie per la fidelizzazione
- **Advocacy**: Come trasformare i clienti in promotori

## 6. ANALISI DEI PREZZI
${formData.budget ? `**Budget disponibile**: ${formData.budget}` : '**Budget disponibile**: [Specificare il budget]'}

### 6.1 Strategia di Pricing
- Analisi dei prezzi della concorrenza
- Percezione del valore da parte dei clienti
- Struttura dei costi
- Modelli di pricing (subscription, one-time, freemium, etc.)
- Elasticità della domanda

### 6.2 Posizionamento di Prezzo
- Premium
- Mid-market
- Budget-friendly
- Value-based pricing

## 7. CANALI DI DISTRIBUZIONE E MARKETING

### 7.1 Canali di Vendita
- Direct-to-consumer (DTC)
- B2B
- E-commerce
- Retail
- Partnership
- Resellers

### 7.2 Strategia di Marketing
- Digital Marketing (SEO, SEM, Social Media, Email)
- Content Marketing
- Influencer Marketing
- PR e Media Relations
- Eventi e Fiere
- Marketing tradizionale

## 8. ANALISI FINANZIARIA

### 8.1 Proiezioni Finanziarie
- Costi di acquisizione cliente (CAC)
- Lifetime Value (LTV)
- Ratio LTV/CAC
- Break-even point
- Margini di profitto previsti
- ROI atteso

### 8.2 Budget Allocation
- Marketing e pubblicità
- Sviluppo prodotto
- Operazioni e logistica
- Team e risorse umane
- Tecnologia e infrastruttura

## 9. ROADMAP E TIMELINE
${formData.timeline ? `**Timeline**: ${formData.timeline}` : '**Timeline**: [Specificare la timeline]'}

### 9.1 Fasi di Lancio
- **Fase 1 (Mesi 1-3)**: Pre-lancio e preparazione
- **Fase 2 (Mesi 4-6)**: Lancio iniziale e test
- **Fase 3 (Mesi 7-12)**: Scaling e ottimizzazione
- **Fase 4 (Anno 2+)**: Espansione e consolidamento

### 9.2 KPI e Metriche di Successo
- Metriche di crescita (utenti, revenue, market share)
- Metriche di engagement
- Metriche di retention
- Metriche di soddisfazione cliente (NPS, CSAT)
- Metriche operative

## 10. RISCHI E MITIGAZIONI

### 10.1 Rischi Identificati
- Rischi di mercato
- Rischi competitivi
- Rischi operativi
- Rischi finanziari
- Rischi tecnologici
- Rischi normativi

### 10.2 Strategie di Mitigazione
Per ciascun rischio, definire:
- Probabilità
- Impatto
- Piani di contingenza
- Misure preventive

## 11. RACCOMANDAZIONI STRATEGICHE

### 11.1 Go-to-Market Strategy
- Posizionamento consigliato
- Messaggi chiave
- Proposta di valore unica (UVP)
- First-mover advantages o fast-follower strategy

### 11.2 Priorità e Quick Wins
- Azioni immediate (30 giorni)
- Obiettivi a breve termine (3-6 mesi)
- Obiettivi a medio termine (6-12 mesi)
- Visione a lungo termine (1-3 anni)

## 12. CONCLUSIONI E NEXT STEPS

### Sintesi Esecutiva
[Riassunto dei punti chiave dell'analisi]

### Decisione Go/No-Go
[Raccomandazione finale basata sull'analisi]

### Prossimi Passi Consigliati
1. [Azione prioritaria 1]
2. [Azione prioritaria 2]
3. [Azione prioritaria 3]

---

**Note**: Questa analisi dovrebbe essere aggiornata trimestralmente per riflettere i cambiamenti del mercato e i progressi dell'azienda.
`;

    setTimeout(() => {
      setAnalysis(prompt);
      setLoading(false);
    }, 500);
  };

  const downloadPrompt = () => {
    const element = document.createElement('a');
    const file = new Blob([analysis], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = 'analisi-mercato-completa.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(analysis);
    alert('Prompt copiato negli appunti!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BarChart3 className="w-12 h-12 text-indigo-600 mr-3" />
            <h1 className="text-5xl font-bold text-gray-900">
              Analisi di Mercato Completa
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Genera un prompt dettagliato per analisi di mercato professionale con tutti i componenti essenziali
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-indigo-100 hover:border-indigo-300 transition-all">
            <TrendingUp className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Analisi Trend</h3>
            <p className="text-sm text-gray-600">Tendenze di mercato e crescita</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-purple-100 hover:border-purple-300 transition-all">
            <Users className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Segmentazione</h3>
            <p className="text-sm text-gray-600">Buyer personas e targeting</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-pink-100 hover:border-pink-300 transition-all">
            <Target className="w-8 h-8 text-pink-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Competizione</h3>
            <p className="text-sm text-gray-600">Analisi SWOT e competitor</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all">
            <DollarSign className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Proiezioni</h3>
            <p className="text-sm text-gray-600">KPI e metriche finanziarie</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Sparkles className="w-6 h-6 text-indigo-600 mr-2" />
              Personalizza l'Analisi
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Settore di Riferimento
                </label>
                <input
                  type="text"
                  placeholder="es. E-commerce, SaaS, FinTech..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nome Azienda
                </label>
                <input
                  type="text"
                  placeholder="es. Acme Inc."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Prodotto/Servizio
                </label>
                <input
                  type="text"
                  placeholder="es. Piattaforma di marketing automation"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.product}
                  onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mercato Target
                </label>
                <input
                  type="text"
                  placeholder="es. PMI italiane nel settore retail"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.targetMarket}
                  onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Principali Competitor
                </label>
                <input
                  type="text"
                  placeholder="es. Competitor A, Competitor B, Competitor C"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.competitors}
                  onChange={(e) => setFormData({ ...formData, competitors: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Budget Disponibile
                </label>
                <input
                  type="text"
                  placeholder="es. €100.000 - €500.000"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Timeline
                </label>
                <input
                  type="text"
                  placeholder="es. 12 mesi, Q1-Q4 2025"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                />
              </div>

              <button
                onClick={generatePrompt}
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Generazione in corso...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Genera Analisi Completa
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Prompt Generato
            </h2>

            {analysis ? (
              <>
                <div className="bg-gray-50 rounded-lg p-6 mb-6 max-h-[600px] overflow-y-auto border-2 border-gray-200">
                  <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono leading-relaxed">
                    {analysis}
                  </pre>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copia
                  </button>

                  <button
                    onClick={downloadPrompt}
                    className="flex-1 bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-purple-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Scarica .md
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-20">
                <BarChart3 className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  Compila i campi e genera il tuo prompt personalizzato
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  Tutti i campi sono opzionali - puoi compilare solo quelli rilevanti
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Questo tool genera un framework completo per l'analisi di mercato con 12 sezioni dettagliate
          </p>
        </div>
      </div>
    </div>
  );
}
