import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Brain, Users, BookOpen, CheckCircle, ArrowRight, Sparkles, Globe, Star } from 'lucide-react';

export default function VpathfindeR() {
  const [step, setStep] = useState('landing'); // landing, profile, results, detail
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const [showMore, setShowMore] = useState(false);

  const studentProfile = `Nom: Alexandre Martin
Âge: 17 ans
Lycée: Lycée Faidherbe, Lille
Spécialités: Mathématiques, NSI (Numérique et Sciences Informatiques)
Notes moyennes: 15/20 (Maths: 16, NSI: 17, Anglais: 14)
Centres d'intérêt: Développement web, Intelligence Artificielle, Gaming compétitif
Projets personnels: Application mobile de gestion de budget, bot Discord pour automatisation
Objectifs: Travailler dans l'IA/ML, startup tech, ou recherche académique
Mobilité: Ouvert à partir en France/Europe
Préférences: Formation avec projets pratiques, communauté active, encadrement flexible`;

  const universities = [
    {
      id: 1,
      name: "Université de Lille - Licence Informatique",
      match: 94,
      location: "Lille, France",
      students: 1200,
      description: "Formation généraliste en informatique avec spécialisation progressive",
      highlights: ["Projets en équipe", "Lab IA moderne", "Stages dès L2"],
      testimonials: [
        { name: "Sophie L.", year: "L3", text: "Ambiance collaborative, profs accessibles, beaucoup de projets pratiques!" },
        { name: "Ahmed K.", year: "M1", text: "J'ai fait toute ma licence ici, excellente préparation pour le master en ML." }
      ]
    },
    {
      id: 2,
      name: "École Polytechnique - Programme Bachelor",
      match: 89,
      location: "Palaiseau, France",
      students: 500,
      description: "Programme pluridisciplinaire élite en sciences et ingénierie",
      highlights: ["Réseau international", "Recherche de pointe", "Double diplômes"],
      testimonials: [
        { name: "Lucas M.", year: "2ème année", text: "Très intense mais incroyable niveau académique et réseau." },
        { name: "Emma R.", year: "3ème année", text: "Opportunités de stage à l'étranger exceptionnelles." }
      ]
    },
    {
      id: 3,
      name: "EPITA - École d'Ingénieurs",
      match: 92,
      location: "Paris, France",
      students: 800,
      description: "École spécialisée en informatique et technologies numériques",
      highlights: ["100% coding", "Hackathons réguliers", "Associations tech"],
      testimonials: [
        { name: "Thomas P.", year: "Ing1", text: "Si tu veux coder H24 avec des passionnés, c'est ici." },
        { name: "Marie D.", year: "Ing2", text: "Beaucoup de projets libres, on apprend en faisant." }
      ]
    },
    {
      id: 4,
      name: "TU München - Computer Science BSc",
      match: 87,
      location: "Munich, Allemagne",
      students: 2000,
      description: "Programme international de renommée mondiale en CS",
      highlights: ["Cours en anglais", "Recherche de pointe", "Campus moderne"],
      testimonials: [
        { name: "David S.", year: "2nd year", text: "Top université européenne, niveau élevé mais super cadre de vie." }
      ]
    },
    {
      id: 5,
      name: "42 Paris - Formation innovante",
      match: 85,
      location: "Paris, France",
      students: 1500,
      description: "Pédagogie par projets, peer-to-peer learning, gratuit",
      highlights: ["0€ de frais", "100% pratique", "Open 24/7"],
      testimonials: [
        { name: "Karim B.", year: "2ème année", text: "Liberté totale, tu apprends à ton rythme, ambiance startup." }
      ]
    }
  ];

  const moreUniversities = [
    { id: 6, name: "INSA Lyon - Département Info", match: 83, location: "Lyon, France" },
    { id: 7, name: "Université Paris-Saclay - L. Info", match: 81, location: "Saclay, France" },
    { id: 8, name: "IMT Atlantique", match: 79, location: "Nantes, France" }
  ];

  const displayedUniversities = showMore ? [...universities, ...moreUniversities] : universities;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden relative">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {/* LANDING PAGE */}
          {step === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen flex flex-col items-center justify-center px-4"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center"
              >
                <motion.div
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(6, 182, 212, 0.5)",
                      "0 0 40px rgba(6, 182, 212, 0.8)",
                      "0 0 20px rgba(6, 182, 212, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  VpathfindeR
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl text-cyan-200 mb-2 tracking-wider"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Next Generation Path Finder
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-sm text-slate-400 mb-12 max-w-md mx-auto"
                >
                  Découvrez votre formation idéale en immersion virtuelle réaliste
                </motion.p>

                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep('profile')}
                  className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-bold text-lg flex items-center gap-3 mx-auto hover:from-cyan-400 hover:to-blue-500 transition-all border border-cyan-400/30"
                  style={{ fontFamily: "'Exo 2', sans-serif" }}
                >
                  GET STARTED
                  <ArrowRight className="w-6 h-6" />
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {/* PROFILE INPUT */}
          {step === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
            >
              <div className="max-w-2xl w-full">
                <motion.h2
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  Votre Profil
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-center text-slate-400 mb-8"
                >
                  Collez vos informations pour un matching intelligent
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-6 mb-6"
                >
                  <textarea
                    defaultValue={studentProfile}
                    className="w-full h-96 bg-slate-950/80 text-cyan-100 border border-cyan-500/20 rounded-xl p-4 font-mono text-sm focus:outline-none focus:border-cyan-400 resize-none"
                    placeholder="Collez votre profil ici..."
                  />
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep('results')}
                  className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:from-cyan-400 hover:to-blue-500 transition-all border border-cyan-400/30"
                >
                  <Brain className="w-6 h-6" />
                  Analyser & Trouver mes formations
                  <Sparkles className="w-6 h-6" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* RESULTS LIST */}
          {step === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen px-4 py-12"
            >
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-12"
                >
                  <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    Vos Formations Optimales
                  </h2>
                  <p className="text-slate-400">Compatibilité calculée via IA prédictive</p>
                </motion.div>

                <div className="grid gap-6 mb-8">
                  {displayedUniversities.map((uni, index) => (
                    <motion.div
                      key={uni.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-6 hover:border-cyan-400/60 transition-all hover:shadow-lg hover:shadow-cyan-500/20"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-2xl font-bold text-cyan-100">{uni.name}</h3>
                            <motion.div
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="px-3 py-1 bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-400/50 rounded-full flex items-center gap-2"
                            >
                              <Star className="w-4 h-4 text-green-400" />
                              <span className="text-green-300 font-bold text-sm">{uni.match}% match</span>
                            </motion.div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
                            <div className="flex items-center gap-1">
                              <Globe className="w-4 h-4" />
                              {uni.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {uni.students} étudiants
                            </div>
                          </div>
                          {uni.description && (
                            <p className="text-slate-300 mb-3">{uni.description}</p>
                          )}
                          {uni.highlights && (
                            <div className="flex flex-wrap gap-2">
                              {uni.highlights.map((highlight, i) => (
                                <span key={i} className="px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-xs text-blue-300">
                                  {highlight}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <motion.button
                          whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(6, 182, 212, 0.4)" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedUniversity(uni)}
                          className="px-4 py-2 bg-slate-800/80 border border-cyan-400/50 rounded-lg text-cyan-300 font-semibold hover:bg-slate-700/80 transition-all flex items-center justify-center gap-2"
                        >
                          <BookOpen className="w-4 h-4" />
                          Description détaillée
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(6, 182, 212, 0.4)" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setSelectedUniversity(uni);
                            setStep('detail');
                          }}
                          className="px-4 py-2 bg-slate-800/80 border border-purple-400/50 rounded-lg text-purple-300 font-semibold hover:bg-slate-700/80 transition-all flex items-center justify-center gap-2"
                        >
                          <Users className="w-4 h-4" />
                          Témoignages
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.8)" }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center justify-center gap-2 border border-cyan-400/50"
                        >
                          <GraduationCap className="w-5 h-5" />
                          Entrer en VR
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {!showMore && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setShowMore(true)}
                    className="w-full px-6 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-all flex items-center justify-center gap-2"
                  >
                    Afficher plus de résultats
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}

          {/* DETAIL VIEW */}
          {step === 'detail' && selectedUniversity && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="min-h-screen px-4 py-12"
            >
              <div className="max-w-4xl mx-auto">
                <motion.button
                  whileHover={{ x: -5 }}
                  onClick={() => setStep('results')}
                  className="mb-6 text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
                >
                  ← Retour aux résultats
                </motion.button>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8"
                >
                  <h2 className="text-4xl font-bold mb-4 text-cyan-100">{selectedUniversity.name}</h2>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-purple-300 flex items-center gap-2">
                      <Users className="w-6 h-6" />
                      Témoignages d'étudiants
                    </h3>
                    <div className="space-y-4">
                      {selectedUniversity.testimonials.map((test, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.2 }}
                          className="bg-slate-950/50 border border-purple-500/20 rounded-xl p-4"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center font-bold">
                              {test.name[0]}
                            </div>
                            <div>
                              <p className="font-semibold text-cyan-100">{test.name}</p>
                              <p className="text-xs text-slate-400">{test.year}</p>
                            </div>
                          </div>
                          <p className="text-slate-300 italic">"{test.text}"</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-cyan-300 flex items-center gap-2">
                      <BookOpen className="w-6 h-6" />
                      Phase 2 : Visite virtuelle réaliste
                    </h3>
                    <div className="bg-slate-950/50 border border-cyan-500/20 rounded-xl p-6">
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300">Campus 3D photogrammétrique avec visites guidées par étudiants actuels</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300">Rencontrez d'autres futurs étudiants en temps réel dans les espaces communs</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300">Sessions programmées : amphi, bibliothèque, résidences, labos</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-blue-300 flex items-center gap-2">
                      <Brain className="w-6 h-6" />
                      Phase 3 : Mise en situation académique
                    </h3>
                    <div className="bg-slate-950/50 border border-blue-500/20 rounded-xl p-6">
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300">2-3 cours simulés de 20 minutes en conditions réelles</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300">Mini-exercices notés pour évaluer votre niveau et identifier les décalages</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300">Découvrez le rythme, les méthodes pédagogiques et le niveau attendu</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(6, 182, 212, 0.8)" }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-8 py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-xl font-bold text-xl flex items-center justify-center gap-3 hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500 transition-all border-2 border-cyan-400/50"
                  >
                    <GraduationCap className="w-7 h-7" />
                    Lancer l'immersion VR complète
                    <Sparkles className="w-7 h-7" />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600;700&family=Exo+2:wght@400;600;700&display=swap');
      `}</style>
    </div>
  );
}